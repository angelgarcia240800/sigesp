/**
 * 
 */
var fromRecepcionDocumento = null; //varibale para almacenar la instacia de objeto de formulario 
var gridDetPresupuestario = null;
var gridDetContables = null;
var gridDetPresCompAmort = null;
var botCerrarAsi = null;
var Actualizar = null;
var fromTotalDebHab = null;
var fromTotales = null;
var contador = 0;
var acum =0;
barraherramienta  = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//----------------------------------------------------------------------------------------------------------------------------------
	
	function verificarEstatus()
	{
		var myJSONObject = {
			"operacion":"verificar_estatus" 
		};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
				var datos = result.responseText;
				var datajson = eval('(' + datos + ')');
				if(datajson!="")
				{
					Ext.getCmp('numniv').setValue(datajson.raiz.numniv);
				}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});		
	}
	
    //-----------------------------------------------------------------------------------------------

	//Creacion del combo clasificacion de concepto
	var reClaConcepto = Ext.data.Record.create([
		{name:'codcla'},
		{name:'dencla'}           
	]);

	var	dsClaConcepto =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz', id: "id"},reClaConcepto)
	});
		
	var myJSONObject = {
		"operacion": 'buscarClasificacionConcepto'
	};	
	
	var ObjSon = JSON.stringify(myJSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : '../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
		params : parametros,
		method: 'POST',
		success: function (resultado, request) { 
			var datos = resultado.responseText;  
			if(datos!=''){
				var DatosNuevo = eval('(' + datos + ')');
				dsClaConcepto.loadData(DatosNuevo);
			}
		}//fin de success
	});//fin de ajax request
	
	//-----------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de los detalles presupuestarios
	var reDetPresupuestario = Ext.data.Record.create([
	    {name: 'spg_cuenta'},
	    {name: 'numdoccom'},
	    {name: 'codestpro'},
	    {name: 'monto'},
	    {name: 'sc_cuenta'},
	    {name: 'procede_doc'},
	    {name: 'codfuefin'},
	    {name: 'estcla'},
	    {name: 'cargo'}
	]);
	
	var dsDetPresupuestario =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetPresupuestario)
	});
						
	var cmDetPresupuestario = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
        {header: "<CENTER>Nro. Compromiso</CENTER>", width: 50, align: 'center', sortable: true, dataIndex: 'numdoccom'},
        {header: "<CENTER>Código Programatico</CENTER>", width: 50, sortable: true, dataIndex: 'codestpro'},
        {header: "<CENTER>Estatus</CENTER>", width: 50, sortable: true, dataIndex: 'estcla', align: 'center', renderer: MostrarEstatus},
        {header: "<CENTER>Código Estadístico</CENTER>", width: 70, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
	    {header: "<CENTER>Fuente de <br> Financiamiento</CENTER>", type: 'float', width: 40, align: 'center', sortable: true, dataIndex: 'codfuefin'},
		{header: "<CENTER>Monto</CENTER>", type: 'float', width: 40, align: 'right', sortable: true, dataIndex: 'monto'}
	]);
	//fin del datastore y columnmodel para la grid 
	
	//creando grid para los detalles presupuestarios
	gridDetPresupuestario = new Ext.grid.EditorGridPanel({
 		width:915,
 		height:200,
		frame:true,
		title:"<H1 align='center'>Cuentas Presupuestarias</H1>",
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		style: 'position:absolute;left:10px;top:625px',
		autoScroll:true,
 		border:true,
 		ds: dsDetPresupuestario,
	   	cm: cmDetPresupuestario,
	   	stripeRows: true,
	  	viewConfig: {forceFit:true},
	  	tbar:[{
	        text:'Agregar Cuenta Presupuestaria',
	        tooltip:'Agregar',
	        iconCls:'agregar',
	        id: 'btagrebie',
	        handler: function(){
	  			var valor = Ext.util.Format.substr(Ext.getCmp('codtipdoc').getValue(),5,1);
	  			if(valor=='C'){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Opción valida solo para tipos de documento Compromete y Causa!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
	  			else{
	  				AgregarCuentasPresupuestarias('',gridDetPresupuestario);
	  			}
			}
		},{
			text:'Eliminar',
			tooltip:'Eliminar',
			iconCls:'remover',
			id:'btelibie',
			handler: function(){
				/*arreglo = gridDetPresupuestario.getSelectionModel().getSelections();
				arregloCon = gridDetContables.getStore();
				if(arreglo.length >0){
					for(var i = arreglo.length - 1; i >= 0; i--){
						for(var j=arregloCon.getCount()-1; j>=0; j--){
		  					if(arregloCon.getAt(j).get('sc_cuenta')==arreglo[i].get('sc_cuenta')){
		  						if(arregloCon.getAt(j).get('monto')==arreglo[i].get('monto')){
		  							gridDetContables.getStore().remove(arregloCon.getAt(j));
		  						}
		  						else{
		  							var monto = parseFloat(ue_formato_operaciones(arreglo[i].get('monto')));
		  							var montoaux = parseFloat(ue_formato_operaciones(arregloCon.getAt(j).get('monto')));
		  							if(monto>=montoaux){
		  								var total = monto-montoaux;
		  							}
		  							else{
		  								var total = montoaux-monto;
		  							}
		  							//total = abs(total);
		  							arreglo[i].set('monto',formatoNumericoMostrar(total,2,'.',',','','','-',''));
		  						}
		  						acumularTotalContable();
		  					}
		  				}
						gridDetPresupuestario.getStore().remove(arreglo[i]);
					}
				}
				else{
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el registro a Eliminar!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				acumularTotalGasto(gridDetPresupuestario,'totalpre');*/
			}
		}]
	});
	
	//-----------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de los detalles presupuestarios compromiso y amortizacion
	var reDetPresCompAmort = Ext.data.Record.create([
	    {name: 'spg_cuenta'},
	    {name: 'numdoccom'},
	    {name: 'codestpro'},
	    {name: 'monto'},
	    {name: 'sc_cuenta'},
	    {name: 'procede_doc'},
	    {name: 'codfuefin'},
	    {name: 'estcla'},
	    {name: 'cargo'}
	]);
	
	var dsDetPresCompAmort =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetPresCompAmort)
	});
						
	var cmDetPresCompAmort = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
        {header: "<CENTER>Nro. Compromiso</CENTER>", width: 50, align: 'center', sortable: true, dataIndex: 'numdoccom'},
        {header: "<CENTER>Código Programatico</CENTER>", width: 50, sortable: true, dataIndex: 'codestpro'},
        {header: "<CENTER>Estatus</CENTER>", width: 50, sortable: true, dataIndex: 'estcla', align: 'center', renderer: MostrarEstatus},
        {header: "<CENTER>Código Estadístico</CENTER>", width: 70, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
	    {header: "<CENTER>Fuente de <br> Financiamiento</CENTER>", type: 'float', width: 40, align: 'center', sortable: true, dataIndex: 'codfuefin'},
		{header: "<CENTER>Monto</CENTER>", type: 'float', width: 40, align: 'right', sortable: true, dataIndex: 'monto'}
	]);
	//fin del datastore y columnmodel para la grid 
	
	//creando grid para los detalles presupuestarios compromiso y amortizacion
	gridDetPresCompAmort = new Ext.grid.EditorGridPanel({
 		width:915,
 		height:200,
		frame:true,
		title:"<H1 align='center'>Cuentas Presupuestarias</H1>",
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		style: 'position:absolute;left:10px;top:625px',
		autoScroll:true,
 		border:true,
 		ds: dsDetPresCompAmort,
	   	cm: cmDetPresCompAmort,
	   	stripeRows: true,
	  	viewConfig: {forceFit:true},
	  	tbar:[{
	        text:'Agregar Compromiso',
	        tooltip:'Agregar',
	        iconCls:'agregar',
	        id: 'btagrebie',
	        handler: function(){
				/*if(Ext.getCmp('comprobante').getValue()=='' || Ext.getCmp('descripcion').getValue()=='' || Ext.getCmp('operaciones').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe llenar los campos Operación, Comprobante, y Descripción!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				else{
					
				}*/
//	  			AgregarPresupuesto();
			}
		},{
	        text:'Agregar Amortización',
	        tooltip:'Agregar',
	        iconCls:'agregar',
	        id: 'btagrebie',
	        handler: function(){
				/*if(Ext.getCmp('comprobante').getValue()=='' || Ext.getCmp('descripcion').getValue()=='' || Ext.getCmp('operaciones').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe llenar los campos Operación, Comprobante, y Descripción!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				else{
					
				}*/
//	  			AgregarPresupuesto();
			}
		},{
			text:'Eliminar',
			tooltip:'Eliminar',
			iconCls:'remover',
			id:'btelibie',
			handler: function(){
				/*arreglo = gridDetPresupuestario.getSelectionModel().getSelections();
				arregloCon = gridDetContables.getStore();
				if(arreglo.length >0){
					for(var i = arreglo.length - 1; i >= 0; i--){
						for(var j=arregloCon.getCount()-1; j>=0; j--){
		  					if(arregloCon.getAt(j).get('sc_cuenta')==arreglo[i].get('sc_cuenta')){
		  						if(arregloCon.getAt(j).get('monto')==arreglo[i].get('monto')){
		  							gridDetContables.getStore().remove(arregloCon.getAt(j));
		  						}
		  						else{
		  							var monto = parseFloat(ue_formato_operaciones(arreglo[i].get('monto')));
		  							var montoaux = parseFloat(ue_formato_operaciones(arregloCon.getAt(j).get('monto')));
		  							if(monto>=montoaux){
		  								var total = monto-montoaux;
		  							}
		  							else{
		  								var total = montoaux-monto;
		  							}
		  							//total = abs(total);
		  							arreglo[i].set('monto',formatoNumericoMostrar(total,2,'.',',','','','-',''));
		  						}
		  						acumularTotalContable();
		  					}
		  				}
						gridDetPresupuestario.getStore().remove(arreglo[i]);
					}
				}
				else{
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el registro a Eliminar!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				acumularTotalGasto(gridDetPresupuestario,'totalpre');*/
			}
		}]
	});
	
	//-----------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de los detalles contables
	var reDetContables = Ext.data.Record.create([
	    {name: 'numdoccom'},
		{name: 'debhab'},
		{name: 'sc_cuenta'},
		{name: 'estatus'},
		{name: 'procede_doc'},
		{name: 'montoD'},
		{name: 'montoH'},
	]);
	
	var dsDetContables =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetContables)
	});
						
	var cmDetContables = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
        {header: "<CENTER>Nro. Compromiso</CENTER>", width: 60, align: 'center', sortable: true, dataIndex: 'numdoccom'},
        {header: "<CENTER>Código Contable</CENTER>", width: 80, sortable: true, dataIndex: 'sc_cuenta'},
        {header: "<CENTER>Debe</CENTER>", width: 30, sortable: true, dataIndex: 'montoD', align: 'center'},
		{header: "<CENTER>Haber</CENTER>", width: 40, sortable: true, dataIndex: 'montoH', align: 'center'}
		
	]);
	//fin del datastore y columnmodel para la grid 
	
	//creando grid para los detalles contables
	gridDetContables = new Ext.grid.EditorGridPanel({
 		width:915,
 		height:200,
		frame:true,
		title:"<H1 align='center'>Cuentas Contable</H1>",
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		style: 'position:absolute;left:10px;top:830px',
		autoScroll:true,
 		border:true,
 		ds: dsDetContables,
   		cm: cmDetContables,
   		stripeRows: true,
  		viewConfig: {forceFit:true},
		tbar:[{
	        text:'Agregar Cuenta Contable',
	        tooltip:'Agregar',
	        iconCls:'agregar',
	        id: 'btagrebie',
	        handler: function(){
				if(Ext.getCmp('numrecdoc').getValue()=='' || Ext.getCmp('codtipdoc').getValue()=='' || Ext.getCmp('cod_pro').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el Tipo de Documento, Proveedor/Beneficiario y escribir el Número de Documento !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				else{
					contador++;
					AgregarCuentasContables(contador,gridDetContables)
				}
			}
		},{
			text:'Eliminar',
			tooltip:'Eliminar',
			iconCls:'remover',
			id:'btelibie',
			handler: function(){
				arreglo = gridDetContables.getSelectionModel().getSelections();
				if(arreglo.length >0){
					for(var i = arreglo.length - 1; i >= 0; i--){
						gridDetContables.getStore().remove(arreglo[i]);
					}
				}
				else{
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el registro a Eliminar!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				AcumularTotalesContables();
			}
		}]
	});
	
	//--------------------------------------------------------------------------------
    
    //Boton cerrar asiento
	botCerrarAsi = new Ext.Button({
		id: 'botcerrarasi',
		style:'position:absolute;left:15px;top:1045px',
	    text: "<H1 align='center'>Cerrar Asiento</H1>",
		listeners:{
			'click' : function(){
				if(Ext.getCmp('estaprord').getValue()=='1'){
					alert("La Recepción de Documentos, no se puede modificar ha sido Aprobada.");
				}
				else{
					procede=Ext.getCmp('procede').getValue();
					if((procede=="CXPRCD")||(procede=="SOBANT")||(procede=="SOBRPC"))
					{
						cuenta=Ext.getCmp('cuenta_proben').getValue();
						if(cuenta!=""){
							var conpre=0;
							var concon=gridDetContables.getStore().getCount();
							var valor = Ext.util.Format.substr(Ext.getCmp('codtipdoc').getValue(),5,1);
							if(valor=='P' || valor=='N' || valor=='S'){
								conpre=gridDetPresupuestario.getStore().getCount();
								if(concon>=1 || conpre>=1){
									//---------------------------------------------------------------------------------
									// Cargar las Cuentas del opener y el seleccionado
									//---------------------------------------------------------------------------------
									parametros="";
									var j=1;
									gridDetPresupuestario.store.each(function (reDetPre){
//										parametros += parametros",'txtspgnrocomp':'"+j+"','procede_doc':'"+reDetCon.get('procede_doc')+"'," +
//										"'documento':'"+reDetCon.get('documento')+"','debhab':'"+reDetCon.get('operacion')+"'," +
//										"'descripcion':'"+reDetCon.get('descripcion')+"','monto':'"+reDetCon.get('monto')+"'}";
//										if(reDetCon.get('sc_cuenta')==Ext.getCmp('sc_cuenta').getValue() && operacion==reDetCon.get('operacion')){
//											parametros=parametros+"&txtspgnrocomp"+j+"="+spgnrocomp+"&txtprogramatica"+j+"="+programatica+"&txtestcla"+j+"="+estcla+" "+
//											   "&txtspgcuenta"+j+"="+spgcuenta+"&txtspgmonto"+j+"="+spgmonto+""+
//											   "&txtcodpro"+j+"="+codpro+"&txtcargo"+j+"="+cargo+"&txtoriginal"+j+"="+original+"&txtcompromiso"+j+"="+compromiso+
//											   "&txtspgsccuenta"+j+"="+spgsccuenta+"&txtspgprocededoc"+j+"="+procededoc+
//											   "&txtcodfuefin"+j+"="+codfuefin+"&txttipbieordcom"+j+"="+tipbieordcom+
//											   "&txtestint"+j+"="+estint+"&txtcuentaint"+j+"="+cuentaint;
//										}
										j++;
									})
									parametros=parametros+"&totrowspg="+conpre+"";
								}
								else
								{
									alert("Debe Tener Detalles Preuspuestarios ó contables para poder Cerrar el asiento.");
								}
							}
							else{
								conpre=gridDetPresCompAmort.getStore().getCount();
								if(concon>=1 || conpre>=1){
									
								}
								else
								{
									alert("Debe Tener Detalles Preuspuestarios ó contables para poder Cerrar el asiento.");
								}
							}
						}
						else
						{
							alert("La cuenta del proveedor para cerrar el asiento esta mal configurada");
						}
					}
				}
			}
		}
	});
	
	//--------------------------------------------------------------------------------
    
    //Boton otros creditos
	botOtroCreditos = new Ext.Button({
		id: 'bototrocre',
		style:'position:absolute;left:300px;top:35px',
		iconCls:'agregar',
	    text: "",
		listeners:{
			'click' : function(){
				AgregarCuentasCargos();
			}
		}
	});
	
	//--------------------------------------------------------------------------------
    
    //Boton deducciones
	botDeducciones = new Ext.Button({
		id: 'botdeduc',
		style:'position:absolute;left:300px;top:95px',
		iconCls:'agregar',
	    text: "",
		listeners:{
			'click' : function(){}
		}
	});
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario de los totales debe y haber
	fromTotalDebHab = new Ext.FormPanel({
		width: 775,
		height: 50,
		title: '',
		style: 'position:absolute;left:150px;top:1035px',
		frame: true,
		border:false,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'',
			style: 'position:absolute;left:0px;top:0px',
			border:true,
			width: 760,
			cls :'fondo',
			height: 35,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Total Debe',
						id: 'totdeb',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:390px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Total Haber',
						id: 'tothab',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			}]
		}]  		
  	})//fin de creacion del formulario de los totales debe y haber
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario de los totales
	fromTotales = new Ext.FormPanel({
		width: 395,
		height: 195,
		title: '',
		style: 'position:absolute;left:530px;top:1090px',
		frame: true,
		border:false,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'Totales',
			style: 'position:absolute;left:0px;top:0px',
			border:true,
			width: 380,
			cls :'fondo',
			height: 180,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:40px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Subtotal',
						id: 'subtotal',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			},{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:40px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Otros Créditos',
						id: 'otrocre',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			},botOtroCreditos,{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:40px;top:65px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Total',
						id: 'total',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:40px;top:95px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Deducciones',
						id: 'deduccion',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			},botDeducciones,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:40px;top:125px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Total General',
						id: 'totgen',
						width: 150,
						disabled : true,
						formatonumerico:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:0,
						allowBlank:true
					}]
				}]
			}]
		}]  		
  	})//fin de creacion del formulario de los totales 	
    
    //-----------------------------------------------------------------------------------------------
	
	//componente catalogo de proveedores
	var reCatProveedor = Ext.data.Record.create([
	    {name: 'cod_pro'}, //campo obligatorio                             
	    {name: 'nompro'},  //campo obligatorio
	    {name: 'dirpro'},  //campo obligatorio
	    {name: 'rifpro'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
		idComponente:'spiprouno',
		reCatalogo: reCatProveedor,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'cod_pro',valor:'cod_pro'},
		             {campo:'nompro',valor:'nompro'},
		             {campo:'rifpro',valor:'rifpro'},
		             {campo:'cuenta_proben',valor:'sc_cuenta'}],
		numFiltroNoVacio: 1
	});

	//componente catalogo de beneficiarios
	var reCatBeneficiario = Ext.data.Record.create([
	    {name: 'ced_bene'}, //campo obligatorio                             
	    {name: 'nombene'},  //campo obligatorio
	    {name: 'apebene'},  //campo obligatorio
	    {name: 'dirbene'},  //campo obligatorio
	    {name: 'rifben'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatbeneficiario = new com.sigesp.vista.comCatalogoBeneficiario({
		idComponente:'spibenuno',
		reCatalogo: reCatBeneficiario,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
		parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'cod_pro',valor:'ced_bene'},
		             {campo:'nompro',valor:'nombene'},
		             {campo:'rifpro',valor:'rifben'},
		             {campo:'cuenta_proben',valor:'sc_cuenta'}],
		numFiltroNoVacio: 1
	});

	//creando store para el combo destino
	var destino = [
	               ['Proveedor','P'],
	               ['Beneficiario','B'],
	               ['Ninguno','-']
	               ]; 

	var stdestino = new Ext.data.SimpleStore({
		fields : [ 'etiqueta', 'valor' ],
		data : destino
	});
	//fin creando store para el combo destino 

	//creando objeto combo destino
	var cmbdestino = new Ext.form.ComboBox({
		store : stdestino,
		fieldLabel : 'Destino',
		labelSeparator : '',
		editable : false,
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tipproben',
		binding:true,
		hiddenvalue:'',
		defaultvalue:'-',
		allowBlank:true,
		width:130,
		typeAhead: true,
		emptyText:'Seleccione',
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		listeners: {
			'select': function(valor){
				if(valor.getValue()=="P") {
					comcampocatproveedor.mostrarVentana();
				}
				else if(valor.getValue()=="B"){
					comcampocatbeneficiario.mostrarVentana();
				}
				else{
					Ext.getCmp('cod_pro').setValue('----------');
				}
					
			}
		}
	});
	
	//--------------------------------------------------------------------------------------------
	                                    	
	var dsProveedor =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reCatProveedor)
	});
	                                    						
	var colmodelcatproveedor = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Codigo</H1>", width: 20, sortable: true,   dataIndex: 'cod_pro'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
		 {header: "<H1 align='center'>Direccion</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
		 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
	]);
		
	//componente campocatalogo para el campo proveedor
	comcatalogoproveedor = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			anchoformbus: 450,
			altoformbus:180, 
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 470,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			colmodelocat: colmodelcatproveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Codigo',id:'codip',valor:'cod_pro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nomp',valor:'nom_pro'},
					   {etiqueta:'Direccion',id:'dirp',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifp',valor:'rif_pro'}],
			posicion:'position:absolute;left:5px;top:410px', 
			tittxt:'Proveedor Alternopara para el Comprobante de Retención de IVA',
			idtxt:'codproalt',
			campovalue:'cod_pro',
			anchoetiquetatext:200,
			anchotext:150,
			anchocoltext:0.44, 
			idlabel:'nombp',
			labelvalue:'nompro',
			anchocoletiqueta:0.50, 
			anchoetiqueta:300,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de unidad ejecutora
	var reUnidadEjecutora = Ext.data.Record.create([
		  {name: 'coddenunidad'},
		  {name: 'estructura'},
		  {name: 'denestpro'},
		  {name: 'coduniadm'},
		  {name: 'denuniadm'},
		  {name: 'codestpro1'},
		  {name: 'codestpro2'},
		  {name: 'codestpro3'},
		  {name: 'codestpro4'},
		  {name: 'codestpro5'},
		  {name: 'estcla'}
	]);
	                                    	
	var dsUnidadEjecutora =  new Ext.data.GroupingStore({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reUnidadEjecutora),
		 sortInfo:{field: 'coduniadm', direction: "ASC"}, 
		 groupField:'coddenunidad' 
	});
	                                    						
	var cmUnidadEjecutora = new Ext.grid.ColumnModel([
		 {header: "<H1>Unidad</H1>", width: 20, sortable: true,   dataIndex: 'coddenunidad'},
		 {header: "<H1 align='center'>Estructura</H1>", width: 30, sortable: true, dataIndex: 'estructura'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'denestpro'}
	]);
		
	//componente campocatalogoAGRUPADO para el campo unidad ejecutora
	comcampocatunieje = new com.sigesp.vista.comCampoCatalogoAgrupado({
			titvencat: "<H1 align='center'>Catálogo de Unidades Ejecutoras</H1>", 
			anchoformbus: 530,
			altoformbus:200,
			anchogrid: 530,
			altogrid: 450,
			anchoven: 550,
			altoven: 520,
			anchofieldset: 850,
			datosgridcat: dsUnidadEjecutora,
			colmodelocat: cmUnidadEjecutora, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora', 'origen':'1'",
			arrfiltro:[{etiqueta:'Código',id:'cod_uni',valor:'coduniadm',longitud:'10'},
					   {etiqueta:'Denominación',id:'den_uni',valor:'denuniadm'},
					   {etiqueta:'Código Estructura',id:'cod_estruc',valor:'estructuras'},
					   {etiqueta:'Denominación Estructura',id:'den_est',valor:'denestpro'}],
			posicion:'position:absolute;left:5px;top:100px', 
			ancholabelform:150, 
			tittxt:'Unidad Ejecutora',
			idtxt:'coduniadm',
			campovalue:'coduniadm',
			anchoetiquetatext:150,
			anchotext:150, 
			anchocoltext:0.38, 
			idlabel:'denuniadm',
			labelvalue:'denuniadm',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'P', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'----------',
			allowblank:false, 
			labelitem:'Estructuras Presupuestarias', 
			datosocultos:1,
			camposocultos:['estructura','codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'],
	});
	//fin componente para el campo unidad ejecutora/
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si la unidad ejecutora fue seleccionada
	function validarUnidadEjecutora(){
		var unidadOk = true;
		
		if((Ext.getCmp('coduniadm').getValue()=='')){
			unidadOk = false;
		}
		return unidadOk;
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si la unidad ejecutora fue seleccionada
	function validarAerolineas(){
		ageviapro=Ext.getCmp('ageviapro').getValue();
		if(ageviapro=="1")
		{
			//window.open("sigesp_cxp_cat_proveedor.php?tipo="+tipo,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=530,height=400,left=50,top=50,location=no,resizable=no");
		}
		else
		{
			alert("Esta opción esta permitida solo para agencias de viajes.");
		}
	}
	
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando el campo de fuente de financiamiento
	var reFuenteFinan = Ext.data.Record.create([
		  {name: 'codfuefin'},
		  {name: 'denfuefin'}
	]);
	                                    	
	var dsFuenteFinan =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reFuenteFinan)
	});
	                                    						
	var colmodelcatfuentefinan = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);
		
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatfuentefinan = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Fuente de Financiamiento</H1>",
			anchoformbus: 450,
			altoformbus:100,
			anchogrid: 450,
			altogrid: 380,
			anchoven: 500,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsFuenteFinan,
			colmodelocat: colmodelcatfuentefinan, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento'",
			arrfiltro:[{etiqueta:'Código',id:'codff',valor:'codfuefin',longitud:'2'},
					   {etiqueta:'Denominación',id:'denff',valor:'denfuefin'}],
			posicion:'position:absolute;left:5px;top:130px', 
			tittxt:'Fuente de Financiamiento',
			idtxt:'codfuefin',
			campovalue:'codfuefin',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'dfuefin',
			labelvalue:'denfuefin',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'LF', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
			arrtxtfiltro:['codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'], //esta
	});
	//fin componente para el campo fuente de financiamiento/
	
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando el campo de orden de pago Ministerio
	var reOrdPagMin = Ext.data.Record.create([
		  {name: 'numordpagmin'},
		  {name: 'codban'},
		  {name: 'ctaban'},
		  {name: 'nomban'},
		  {name: 'dencta'},
		  {name: 'porrepfon'},
		  {name: 'fecmov'},
		  {name: 'codtipcta'},
		  {name: 'nomtipcta'},
		  {name: 'sc_cuenta'},
		  {name: 'monto'},
		  {name: 'codtipfon'},
		  {name: 'dentipfon'},
		  {name: 'consumido'},
		  {name: 'disponible'}
	]);
	                                    	
	var dsOrdPagMin =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reOrdPagMin)
	});
	                                    						
	var colmodelcatOrdPagMin = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Nro. Orden Pago</H1>", width: 70, sortable: true,   dataIndex: 'numordpagmin'},
		 {header: "<H1 align='center'>Banco</H1>", width: 70, sortable: true, dataIndex: 'nomban'},
		 {header: "<H1 align='center'>Cuenta</H1>", width: 70, sortable: true,   dataIndex: 'ctaban'},
		 {header: "<H1 align='center'>Monto</H1>", width: 40, sortable: true, dataIndex: 'monto'},
		 {header: "<H1 align='center'>% Reposición</H1>", width: 50, sortable: true, dataIndex: 'porrepfon'},
		 {header: "<H1 align='center'>% Consumido</H1>", width: 50, sortable: true, dataIndex: 'consumido'},
		 {header: "<H1 align='center'>Disponible</H1>", width: 50, sortable: true, dataIndex: 'disponible'}
	]);
		
	//componente campocatalogo para el campo orden de pago Ministerio
	comcampocatOrdPagMin = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Orden de Pago Ministerio</H1>",
			anchoformbus: 800,
			altoformbus:100,
			anchogrid: 800,
			altogrid: 350,
			anchoven: 820,
			altoven: 420,
			anchofieldset: 850,
			datosgridcat: dsOrdPagMin,
			colmodelocat: colmodelcatOrdPagMin, 
			rutacontrolador:'../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
			parametros: "ObjSon={'operacion': 'buscarOrdPagMin'",
			arrfiltro:[{etiqueta:'Nro. Orden de Pago Ministerio',id:'numordpm',valor:'numordpagmin',longitud:'15'}],
			posicion:'position:absolute;left:5px;top:310px', 
			tittxt:'Nro. Orden de Pago Ministerio',
			idtxt:'numordpagmin',
			campovalue:'numordpagmin',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'',
			labelvalue:'',
			anchocoletiqueta:0.50,
			anchoetiqueta:0,
			tipbus:'P', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true
	});
	//fin componente para el campo fuente de financiamiento/
	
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
		fieldLabel:'Tipo de Documento',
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

	//Creando formulario principal 
	var Xpos = ((screen.width/2)-(480));
	var Ypos = ((screen.height/2)-(650/2));
	fromRecepcionDocumento = new Ext.FormPanel({
		title: "<H1 align='center'>Registro de Recepción de Documentos</H1>",
		applyTo: 'formulario',
		width: 960,
		height: 500,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [{
			xtype:"fieldset", 
			title:'Datos del Documento',
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 920,
			cls :'fondo',
			height: 130,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 130,
					items: [{
						xtype: 'label',  //'textfield',
//						labelSeparator :'',
//						style:'font-weight: bold; border:none;background:#f1f1f1',
//						fieldLabel: 'Estatus',
						text:'Estatus',
						id: 'estlabel',
						width: 100,
//						value: 'REGISTRO'
					}/*,{
						xtype: 'hidden',
						id: 'estprodoc',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						value:'R'
					}*/]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:152px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 150,
					items: [{
						xtype:'label',
						text:'REGISTRO',
						id:'estprosol',
						style: {color:'#002EB8'}     
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:750px;top:20px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:40,
					items:[{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Fecha",
						name:'Fecha',
						id:'fecregdoc',
						allowBlank:false,
						width:100,
						binding:true,
						defaultvalue:'1900-01-01',
						hiddenvalue:'',
						value: new Date().format('d-m-Y'),
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:50px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:130,
					items:[ComboTipoDocumento]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:80px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:130, //130
					items:[cmbdestino]
				},{
					layout: "form",
					border: false,
					labelWidth: 10,
					items: [{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'cod_pro',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true,
						width: 130
					}]
				},{
					layout: "form",
					border: false,
					labelWidth: 10,
					items: [{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'nompro',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'Ninguno',
						allowBlank:true,
						width: 300
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:750px;top:80px',
				border:false,
				items:[{
					layout: "form",
					border: true,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						fieldLabel: 'RIF',
						labelSeparator :'',
						id: 'rifpro',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						width: 110
					}]
				}]
			},
			{
				xtype: 'hidden',
				id: 'ageviapro',
				binding:true,
				hiddenvalue:'',
				defaultvalue:''
			}]
		},{
			xtype:"fieldset", 
			title:'Información del Documento',
			style: 'position:absolute;left:10px;top:140px',
			border:true,
			width: 920,
			cls :'fondo',
			height: 480,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 150,
					items: [{
						xtype: 'textfield',
						fieldLabel: 'Número de Documento',
						labelSeparator :'',
						id: 'numrecdoc',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						width: 150,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
					}]
				}]
			},{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:600px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 130,
					items: [{
						xtype: 'textfield',
						fieldLabel: 'Número de Control',
						labelSeparator :'',
						id: 'numref',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						width: 150,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:50px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:150,
					items:[{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Fecha de Emisión",
						name:'FechaEmision',
						id:'fecemidoc',
						allowBlank:false,
						width:100,
						binding:true,
						defaultvalue:'1900-01-01',
						hiddenvalue:'',
						value: new Date().format('d-m-Y'),
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:600px;top:50px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:130,
					items:[{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Fecha de Vencimiento",
						name:'FechaVencimiento',
						id:'fecvendoc',
						allowBlank:false,
						width:100,
						binding:true,
						defaultvalue:'1900-01-01',
						hiddenvalue:'',
						value: new Date().format('d-m-Y'),
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:80px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 150,
					items: [{
						xtype: 'textfield',
						fieldLabel: 'Número de Control Interno',
						labelSeparator :'',
						id: 'codrecdoc',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						width: 150,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
					}]
				}]
			},{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:600px;top:80px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 130,
					items: [{
						xtype: 'textfield',
						fieldLabel: 'Número de Expediente',
						labelSeparator :'',
						id: 'numexprel',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						width: 150,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
					}]
				}]
			},comcampocatunieje.fieldsetCatalogo,
			  comcampocatfuentefinan.fieldsetCatalogo,
			{
     			layout: "column",
				border: false,
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:170px',
				items: [{
					layout: "form",
 					border: false,
 					labelWidth: 150,			
 					items: [{
 						xtype:"combo",
 			        	store: dsClaConcepto,
 			        	labelSeparator :'',
 			        	valueField: 'codcla',
 			        	displayField: 'dencla', 
 			        	id:"codcla",
 			        	typeAhead: true,
 			        	mode: 'local',
				        triggerAction: 'all',
				        fieldLabel:'Clasificación del Concepto',
				   	    listWidth:200,
				   	    editable:false,
				        width:200
 		    		}]
         		}]
       		},
       		{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:200px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:150,
					items:[{
						xtype: 'textarea',
						labelSeparator :'',
						fieldLabel: 'Concepto',
						id: 'dencondoc',
						width: 650,
						height: 50,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					 }]
				}]
			},
       		{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:260px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:150,
					items:[{
						xtype: 'textarea',
						labelSeparator :'',
						fieldLabel: 'Concepto de Anulación',
						id: 'conanurd',
						width: 650,
						height: 50,
						readOnly:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true
					 }]
				}]
			},comcampocatOrdPagMin.fieldsetCatalogo,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:200px;top:350px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 180,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Compra de Activos Fijos',
						id: 'activos',
						inputValue:200,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:500px;top:350px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 160,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Reposiciones',
						id: 'repcajchi',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:200px;top:380px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 180,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Asociado al Libro de Compras',
						id: 'estlibcom',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:500px;top:380px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 160,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Impuesto Municipal',
						id: 'estimpmun',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},comcatalogoproveedor.fieldsetCatalogo,
			{
				xtype: 'hidden',
				id: 'estructura',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'codestpro1',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'codestpro2',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'codestpro3',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'codestpro4',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'codestpro5',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-------------------------'
			},
			{
				xtype: 'hidden',
				id: 'estcla',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'-'
			},
			{
				xtype: 'hidden',
				id: 'procede',
				binding:true,
				hiddenvalue:'',
				value:'CXPRCD',
				defaultvalue:'CXPRCD'
			},
			{
				xtype: 'hidden',
				id: 'numniv',
				binding:true,
				defaultvalue:'',
				allowBlank:true
			},
			{
				xtype: 'hidden',
				id: 'cuenta_proben',
				binding:true,
				hiddenvalue:'',
				defaultvalue:''
			},
			{
				xtype: 'hidden',
				id: 'estaprord',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'0'
			}]
		}]
	});	
	llenarComboTipoDocumento();
	verificarEstatus();
}); //fin creando formulario principal con parametros de busqueda y grid de modificaciones

//-------------------------------------------------------------------------------------------------------------------------	

//Funcion que muestra el estatus Accion-Proyecto
function MostrarEstatus(valor){
	if(valor=='A'){
		return 'Accion';
	}
	else if(valor=='P'){
		return 'Proyecto';	
	}
	else{
		return 'Ninguno';
	}
}

//-------------------------------------------------------------------------------------------------------------------------	

//Funcion que llama al catalogo de comprobante presupuestario
function irBuscar(){
	CatalogoRecepcion(acum,'','','','','','','');
	acum++;
}

//-------------------------------------------------------------------------------------------------------------------------	

//Funcion que imprime la recepcion de documento
function irImprimir(){
//	CatalogoComprobante();
}

//-------------------------------------------------------------------------------------------------------------------------		 

//Funcion que guardar el comprobante presupuestario
function irGuardar(){
	if(Ext.getCmp('procede').getValue()!='SPICMP'){
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'No puede editar un comprobante, que no fue generado por este modulo !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
		});
	}
	else{
		if (Ext.getCmp('comprobante').getValue()!='' && Ext.getCmp('descripcion').getValue()!=''){
		var cadjson = '';
		var valido = true;
		var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
		var montotpre = 0;
		var montotcon = 0;
		gridDetPresupuestario.store.each(function (reDetPre){
			var monto = parseFloat(ue_formato_operaciones(reDetPre.get('monto')));
			monto = Math.abs(monto);
			montotpre += monto;
		})
		gridDetContables.store.each(function (reDetCon){
			if(reDetCon.get('operacion')=='D'){
				var monto = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
				montotcon += monto;
			}
		})
		if(gridDetContables.store.getCount()>0){
			if(montotpre!=montotcon){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Asiento Contable Descuadrado !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
				valido = false;
			}
		}
		if(valido){
			if(gridDetContables.store.getCount()>0){
				if(Ext.getCmp('diferencia').getValue()!=aux){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Asiento Contable Descuadrado !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
					valido = false;
				}
			}
		}
		var evento = 'INSERT';
		if(Actualizar!=null){
			var evento = 'UPDATE';
		}
		cadjson = "{'operacion':'guardar','codsis':'"+sistema+"','nomven':'"+vista+"','evento':'"+evento+"',"+getJsonFormulario(fromRecepcionDocumento);
		cadjson += ",'detallesPresupuestario':[";	
		if(valido) {
			var numDetalle = 0;
			gridDetPresupuestario.store.each(function (reDetPre){
				if(numDetalle==0){
					cadjson +="{'spi_cuenta':'"+reDetPre.get('spi_cuenta')+"','procede_doc':'"+reDetPre.get('procede_doc')+"'," +
					"'documento':'"+reDetPre.get('documento')+"','operacion':'"+reDetPre.get('operacion')+"'," +
					"'codfuefin':'"+"-------------------------"+"','codestpro1':'"+"-------------------------"+"'," +
					"'codestpro2':'"+"-------------------------"+"','codestpro3':'"+"-------------------------"+"'," +
					"'codestpro4':'"+"-------------------------"+"','codestpro5':'"+"-------------------------"+"'," +
					"'estcla':'"+"-"+"','descripcion':'"+reDetPre.get('descripcion')+"'," +
					"'monto':'"+reDetPre.get('monto')+"'}";
				}
				else{
					cadjson +=",{'spi_cuenta':'"+reDetPre.get('spi_cuenta')+"','procede_doc':'"+reDetPre.get('procede_doc')+"'," +
					"'documento':'"+reDetPre.get('documento')+"','operacion':'"+reDetPre.get('operacion')+"'," +
					"'codfuefin':'"+"-------------------------"+"','codestpro1':'"+"-------------------------"+"'," +
					"'codestpro2':'"+"-------------------------"+"','codestpro3':'"+"-------------------------"+"'," +
					"'codestpro4':'"+"-------------------------"+"','codestpro5':'"+"-------------------------"+"'," +
					"'estcla':'"+"-"+"','descripcion':'"+reDetPre.get('descripcion')+"'," +
					"'monto':'"+reDetPre.get('monto')+"'}";
				}
				numDetalle++;
			});
			cadjson += "],'detallesContable':[";
			var numDetalle = 0;
			if(gridDetContables.store.getCount()>0){
				gridDetContables.store.each(function (reDetCon){
					if(numDetalle==0){
						cadjson +="{'sc_cuenta':'"+reDetCon.get('sc_cuenta')+"','procede_doc':'"+reDetCon.get('procede_doc')+"'," +
						"'documento':'"+reDetCon.get('documento')+"','debhab':'"+reDetCon.get('operacion')+"'," +
						"'descripcion':'"+reDetCon.get('descripcion')+"','monto':'"+reDetCon.get('monto')+"'}";
					}
					else{
						cadjson +=",{'sc_cuenta':'"+reDetCon.get('sc_cuenta')+"','procede_doc':'"+reDetCon.get('procede_doc')+"'," +
						"'documento':'"+reDetCon.get('documento')+"','debhab':'"+reDetCon.get('operacion')+"'," +
						"'descripcion':'"+reDetCon.get('descripcion')+"','monto':'"+reDetCon.get('monto')+"'}";
					}
					numDetalle++;
				});
			}
		}
		cadjson += "]}";
		if(valido){
			obtenerMensaje('procesar','','Procesando Información');
			try{
				var objjson = Ext.util.JSON.decode(cadjson);
				if(typeof(objjson) == 'object'){
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/spi/sigesp_ctr_spi_comprobante.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido==true)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irNuevo();
							}
							else
							{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
							}
						}
					});
				}
			}	
			catch(e){
				alert('Verifique los datos, esta insertando caracteres invalidos '+e);
			}
		}
	}
	}
}

//-------------------------------------------------------------------------------------------------------------------------		 

//Funcion que limpia la pantalla para generar un nuevo comprobante presupuestario
function irNuevo(){
	limpiarFormulario(fromRecepcionDocumento);
	gridDetPresupuestario.store.removeAll();
	gridDetContables.store.removeAll();
//	gridDetContables.hide();
	limpiarFormulario(frmTotalContable);
//	frmTotalContable.hide();
}

//-------------------------------------------------------------------------------------------------------------------------		 

//Funcion que elimina el comprobante presupuestario
function irEliminar(){
	if(Ext.getCmp('procede').getValue()!='SPICMP'){
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'No puede editar un comprobante, que no fue generado por este modulo !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
		});
	}
	else{
		var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
		var valido = true;
		function respuesta(btn){
			if(btn=='yes'){
				obtenerMensaje('procesar','','Procesando Información');
				var cadjson = "{'operacion':'eliminar','codsis':'"+sistema+"','nomven':'"+vista+"',"+getJsonFormulario(fromRecepcionDocumento);
				cadjson += "}";
				if(valido){
					try{
						var objjson = Ext.util.JSON.decode(cadjson);
						if(typeof(objjson) == 'object'){
							var parametros = 'ObjSon=' + cadjson;
							Ext.Ajax.request({
								url : '../../controlador/spi/sigesp_ctr_spi_comprobante.php',
								params : parametros,
								method: 'POST',
								success: function ( result, request){
									datos = result.responseText;
									Ext.Msg.hide();
									var datajson = eval('(' + datos + ')');
									if(datajson.raiz.valido==true)
									{	
										Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
										irNuevo();
									}
									else
									{
										Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
									}
								}
							});
						}
					}	
					catch(e){
						alert('Verifique los datos, esta insertando caracteres invalidos '+e);
					}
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
}

//-------------------------------------------------------------------------------------

//funcion que acumula los montos de la grid detalle contable
function AcumularTotalesContables(){
	var mondeb = 0;
	var monhab = 0;
	var monsub = 0;
	var cargos = 0;
	var montot = 0;
	var mondec = 0;
	var totalgen = 0;
	gridDetContables.store.each(function (registro){
		if(registro.get('debhab')=='D'){
			monauxuno = parseFloat(ue_formato_operaciones(registro.get('montoD')));
			mondeb += monauxuno;
		}
		else{
			monauxdos = parseFloat(ue_formato_operaciones(registro.get('montoH')));
			monhab += monauxdos;
		}
    })
    monsub = mondeb-monhab;
	if(Ext.getCmp('otrocre').getValue()!=''){
		cargos = parseFloat(ue_formato_operaciones(Ext.getCmp('otrocre').getValue()));
	}
	if(Ext.getCmp('deduccion').getValue()!=''){
		mondec = parseFloat(ue_formato_operaciones(Ext.getCmp('deduccion').getValue()));
	}
	montot = monsub+cargos;
	totalgen = montot-mondec;
	Ext.getCmp('totdeb').setValue(formatoNumericoMostrar(mondeb,2,'.',',','','','-',''));
	Ext.getCmp('tothab').setValue(formatoNumericoMostrar(monhab,2,'.',',','','','-',''));
	Ext.getCmp('subtotal').setValue(formatoNumericoMostrar(monsub,2,'.',',','','','-',''));
	Ext.getCmp('otrocre').setValue(formatoNumericoMostrar(cargos,2,'.',',','','','-',''));
	Ext.getCmp('total').setValue(formatoNumericoMostrar(montot,2,'.',',','','','-',''));
	Ext.getCmp('deduccion').setValue(formatoNumericoMostrar(mondec,2,'.',',','','','-',''));
	Ext.getCmp('totgen').setValue(formatoNumericoMostrar(totalgen,2,'.',',','','','-',''));
}

//-------------------------------------------------------------------------------------------------------------------------		 

//Funcion que acumula los totales de la grid de detalle contable
function acumularTotales()
{
	var totaldebe = 0;
	var totalhaber = 0;

	gridDetContables.store.each(function (reDetCon){
		if(reDetCon.get('operacion')=='D'){
			montodebe = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
			totaldebe = totaldebe+montodebe;
		}
		else if(reDetCon.get('operacion')=='H'){
			montohaber = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
			totalhaber = totalhaber+montohaber;
		}
	})

	resta=totaldebe-totalhaber;
	Ext.getCmp('totaldeb').setValue(formatoNumericoMostrar(totaldebe,2,'.',',','','','-',''));
	Ext.getCmp('totalhab').setValue(formatoNumericoMostrar(totalhaber,2,'.',',','','','-',''));
	Ext.getCmp('diferencia').setValue(formatoNumericoMostrar(resta,2,'.',',','','','-',''));
}

//-------------------------------------------------------------------------------------------------------------------------		 

function acumularTotalIngreso(grid,campo){
	var monto = 0;
	var montotal = 0;
	grid.store.each(function (reDet){
		var monto = reDet.get('monto');
		monto = parseFloat(ue_formato_operaciones(monto));
		montotal += monto; 
		monto = 0;
	}); //totalpresupuesto
	Ext.getCmp(campo).setValue(formatoNumericoMostrar(montotal,2,'.',',','','','-',''));
}

//-------------------------------------------------------------------------------------------------------------------------		 

//Funcion que retorna la descripcion de la operacion del comprobante
function MostrarOperacion(valor){
	if(valor=='D'){
		return 'Debe';
	}
	else if(valor=='H'){
		return 'Haber';
	}
}

//-------------------------------------------------------------------------------------------------------------------------	

//Funcion que valida si el comprobante y la descripcion estan llenos para poder agregar los detalles contables
function validarDocumentoDescripcion(){
	var documentoOk = true;
	if(Ext.getCmp('comprobante').getValue()=='' || Ext.getCmp('descripcion').getValue()==''){
		documentoOk = false;
	}
	return documentoOk;
}

//----------------------------------------------------------------------------------------------------------------------------------

//Funcion que completa el comprbante con ceros para alcanzar la longitud maxima
function llenarCampoNumdoc(campo)
{
	var myJSONObject = {
			"operacion" :'llenar_documento',
			"numdoc"    : campo
	};
	var ObjSon= JSON.stringify(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scg/sigesp_ctr_scg_comprobante_contable.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) 
		{ 
			var numdoc = result.responseText;
			if (numdoc.length != 0)
			{
				Ext.getCmp('comprobante').setValue(numdoc);
			}
		}
	});
}

