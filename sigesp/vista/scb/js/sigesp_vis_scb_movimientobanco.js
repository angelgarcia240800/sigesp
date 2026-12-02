///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-11-2012
// * @DESARROLLADOR: ING. CARLOS ZAMBRANO
// * @DESCRIPCION: js correspondiente a la vista de movimientos de banco
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmMovimientoBanco = null;  //instancia del formulario de movimiento banco
var Actualizar = null;
var gridDetallesContables = null;
var gridDetallesIngresos = null;
var gridDetallesGastos = null;
var frmTotalIngreso = null;
var frmTotalPresupuesto = null;
var frmTotalContable = null;
var busco = false;
var mensaje = '';
var codestpro = '';
var cmbafectacion = null;
var dsAfectacion = null;
var dsConcepto = null;
var cmbtipoconcepto = null;
//var rutaSesion	= '../../controlador/sss/sigesp_ctr_sss_sesion.php'; 	// Ruta del Controlador de la Sesion
var rutae ='../../controlador/scb/sigesp_ctr_scb_emision_chq.php'; //ruta del controlador
var rutap ='../../controlador/scb/sigesp_ctr_scb_progpago.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL PRESUPUESTO	
//**********************************************************************************************************************************
	//creando datastore y columnmodel para la grid de ingresos
	var reDetaIngreso = Ext.data.Record.create([
		{name: 'spi_cuenta'},
		{name: 'denominacion'},
		{name: 'sc_cuenta'},
		{name: 'documento'},
		{name: 'operacion'},
		{name: 'monto'},
		{name: 'edicion'},
		{name: 'procede'},
		{name: 'codestpro1'},
		{name: 'codestpro2'},
		{name: 'codestpro3'},
		{name: 'codestpro4'},
		{name: 'codestpro5'},
		{name: 'estcla'},
	]);
	
	var dsDetaIngreso =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaIngreso )
	});
						
	var cmDetaIngreso = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'spi_cuenta', align: 'center'},
		{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'denominacion'},
		{header: "<CENTER>Procede</CENTER>", width: 60, align: 'center', sortable: true, dataIndex: 'procede'},
		{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'documento', align: 'center'},
		{header: "<CENTER>Operación</CENTER>", width: 50, sortable: true, dataIndex: 'operacion', align: 'center'},
		{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto', align: 'right'}
	]);
	
	//creando grid para los detalles de ingresos
	gridDetallesIngresos = new Ext.grid.EditorGridPanel({
		width:900,
		height:265,
		frame:true,
		title:"<H1 align='center'>Detalle Ingresos</H1>",
		style: 'position:absolute;left:10px;top:465px',
		autoScroll:true,
		border:true,
		ds: dsDetaIngreso,
		cm: cmDetaIngreso,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:"<H1>Agregar detalle Ingreso</H1>",
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagrebie',
				handler:function(){
					var valido = false;
					if(Ext.getCmp('blNCo').checked){
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'No se pueden agregar detalles de ingresos al documento no contabilizable !!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						if(Ext.getCmp('codigoproben').getValue()!='' && 
								Ext.getCmp('codafect').getValue()!='' && Ext.getCmp('ctaban').getValue()!='' &&
								Ext.getCmp('codban').getValue()!='' && Ext.getCmp('numdoc').getValue()!='' &&
								Ext.getCmp('conmov').getValue()!='' && Ext.getCmp('monto').getValue()!='' && 
								Ext.getCmp('monobjret').getValue()!='')
						{
							valido = true;
						}
						if(valido){
							if(Ext.getCmp('monobjret').getValue()>Ext.getCmp('monto').getValue()){
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:'El monto objeto retención no puede ser mayor al monto',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
							else{
								AgregarIngreso();
							}
						}
						else{
							Ext.MessageBox.show({
								title:'Mensaje',
								msg:'Complete los datos del Movimiento',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
						}
					}
				}  
			},
			{
			text:"<H1>Eliminar detalle Ingreso</H1>",
	        tooltip:'Eliminar',
	        iconCls:'remover',
	        id:'remover',
	        handler: function(){
	  				arreglo = gridDetallesIngresos.getSelectionModel().getSelections();
	  				arregloCon = gridDetallesContables.getStore();
	  				if(arreglo.length>0){
			  			for(var j=arreglo.length-1; j>=0; j--){
			  				for(var k=arregloCon.getCount()-1; k>=0; k--){
			  					codigo = arreglo[j];
			  					if(arregloCon.getAt(k).get('scg_cuenta')==codigo.get('sc_cuenta')){
			  						gridDetallesContables.getStore().remove(arregloCon.getAt(k));
			  					}
			  				}
			  				gridDetallesIngresos.getStore().remove(arreglo[j]);
				  		}
			  			AcumularTotalesContables();
			  			AcumularTotalesIngGas(gridDetallesIngresos,'totalingreso');
		  			}
	  				else{
	  					Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar los registros a Eliminar!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	  				}
				}
			}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando datastore y columnmodel para la grid de gastos
	var reDetaGasto = Ext.data.Record.create([
		{name: 'sc_cuenta'}, 
		{name: 'spg_cuenta'},
		{name: 'denominacion'},
		{name: 'procede'},
		{name: 'operacion'},
		{name: 'documento'},
		{name: 'monto'},
		{name: 'estatus'},
		{name: 'codestpro'},
		{name: 'codestpro1'},
		{name: 'codestpro2'},
		{name: 'codestpro3'},
		{name: 'codestpro4'},
		{name: 'codestpro5'},
		{name: 'estcla'},
	]);
	
	var dsDetaGasto =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaGasto )
	});
						
	var cmDetaGasto = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
		{header: "<CENTER>Programático</CENTER>", width: 50, sortable: true, dataIndex: 'codestpro'},
		{header: "<CENTER>Documento</CENTER>", width: 60, align: 'center', sortable: true, dataIndex: 'documento'},
		{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'denominacion'},
		{header: "<CENTER>Procede</CENTER>", width: 50, sortable: true, dataIndex: 'procede', align: 'center'},
		{header: "<CENTER>Operación</CENTER>", width: 50, sortable: true, dataIndex: 'operacion', align: 'center'},
		{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto', align: 'right'}
	]);
								
	//creando grid para los detalles de gastos
	gridDetallesGastos = new Ext.grid.EditorGridPanel({
		width:900,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Presupuestarios</H1>",
		style: 'position:absolute;left:10px;top:475px',
		autoScroll:true,
		border:true,
		ds: dsDetaGasto,
		cm: cmDetaGasto,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:"<H1>Agregar detalle Presupuesto</H1>",
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagrebie',
				handler:function(){
					var valido = false;
					if(Ext.getCmp('blNCo').checked){
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'No se pueden agregar detalles de gatos al documento no contabilizable !!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						if(Ext.getCmp('codope').getValue()=='ND' || Ext.getCmp('codope').getValue()=='CH'){
							if(Ext.getCmp('codigoproben').getValue()!='' && 
							Ext.getCmp('codafect').getValue()!='' && Ext.getCmp('ctaban').getValue()!='' &&
							Ext.getCmp('codban').getValue()!='' && Ext.getCmp('numdoc').getValue()!='' &&
							Ext.getCmp('conmov').getValue()!='' && Ext.getCmp('monto').getValue()!='' && 
							Ext.getCmp('monobjret').getValue()!='')
							{
								valido = true;
							}
						}
						else if(Ext.getCmp('codope').getValue()=='RE'){
							if(Ext.getCmp('ctaban').getValue()!='' && Ext.getCmp('codigoproben').getValue()!='' &&
							Ext.getCmp('codban').getValue()!='' && Ext.getCmp('numdoc').getValue()!='' &&
							Ext.getCmp('conmov').getValue()!='' && Ext.getCmp('monto').getValue()!='' && 
							Ext.getCmp('monobjret').getValue()!='')
							{
								valido = true;
							}
						}
						if(valido){
							if(Ext.getCmp('monobjret').getValue()>Ext.getCmp('monto').getValue()){
								Ext.MessageBox.show({
								title:'Mensaje',
								msg:'El monto objeto retención no puede ser mayor al monto',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
								});
							}
							else{
								AgregarPresupuesto();
							}
						}
						else{
							Ext.MessageBox.show({
							title:'Mensaje',
							msg:'Complete los datos del Movimiento',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
							});
						}
						}
					}   
				},
				{
				text:"<H1>Eliminar detalle Presupuesto</H1>",
		        tooltip:'Eliminar',
		        iconCls:'remover',
		        id:'remover',
		        handler: function(){
	  				arreglo = gridDetallesGastos.getSelectionModel().getSelections();
	  				arregloCon = gridDetallesContables.getStore();
	  				if(arreglo.length>0){
			  			for(var j=arreglo.length-1; j>=0; j--){
			  				for(var k=arregloCon.getCount()-1; k>=0; k--){
			  					codigo = arreglo[j];
			  					if(arregloCon.getAt(k).get('scg_cuenta')==codigo.get('sc_cuenta')){
			  						gridDetallesContables.getStore().remove(arregloCon.getAt(k));
			  					}
			  				}
			  				gridDetallesGastos.getStore().remove(arreglo[j]);
				  		}
			  			AcumularTotalesContables();
			  			AcumularTotalesIngGas(gridDetallesGastos,'totalpresupuesto');
		  			}
	  				else{
	  					Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar los registros a Eliminar!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	  				}
				}
				}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando datastore y columnmodel para la grid de contables
	var reDetaContable = Ext.data.Record.create([
		{name: 'sc_cuenta'}, 
		{name: 'scg_cuenta'}, 
		{name: 'numdoc'},
		{name: 'descripcion'},
		{name: 'procede'},
		{name: 'debhab'},
		{name: 'monto'},
		{name: 'deduccion'},
		{name: 'estatus'}
	]);

	var dsDetaContable =  new Ext.data.Store({
	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaContable )
	});
					
	var cmDetaContable = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'scg_cuenta', align: 'center'},
		{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'numdoc', align: 'center'},
		{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'descripcion'},
		{header: "<CENTER>Procede</CENTER>", width: 50, sortable: true, dataIndex: 'procede', align: 'center'},
		{header: "<CENTER>Debe / Haber</CENTER>", width: 60, sortable: true, dataIndex: 'debhab', align: 'center',renderer: MostrarDebHab},
		{header: "<CENTER>Monto</CENTER>", width: 50, sortable: true, dataIndex: 'monto', align: 'right'},
		{header: "<CENTER>Deducción</CENTER>", width: 50, sortable: true, dataIndex: 'deduccion', align: 'right'}
		
	]);

	//creando grid para los detalles contables
	gridDetallesContables = new Ext.grid.EditorGridPanel({
		width:900,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Contable</H1>",
		style: 'position:absolute;left:10px;top:800px',
		autoScroll:true,
		border:true,
		ds: dsDetaContable,
		cm: cmDetaContable,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:"<H1>Agregar detalle Contable</H1>",
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagrebie',
				handler:function(){
					var valido = true;
					if(Ext.getCmp('blNCo').checked){
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'No se pueden agregar detalles contables al documento no contabilizable !!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						if(status=='C' && status=='O' && status=='A'){
							Ext.MessageBox.show({
								title:'Mensaje',
								msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado !!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
							valido = false;
						}
						if(status=='P'){
							Ext.MessageBox.show({
								title:'Mensaje',
								msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
							valido = false;
						}
						if(valido){
							valido = false;
							if(Ext.getCmp('codope').getValue()=='NC' || Ext.getCmp('codope').getValue()=='ND' || 
									Ext.getCmp('codope').getValue()=='DP' || Ext.getCmp('codope').getValue()=='CH'){
								if(Ext.getCmp('codigoproben').getValue()!='' && 
										Ext.getCmp('codafect').getValue()!='' && Ext.getCmp('ctaban').getValue()!='' &&
										Ext.getCmp('codban').getValue()!='' && Ext.getCmp('numdoc').getValue()!='' &&
										Ext.getCmp('conmov').getValue()!='' && Ext.getCmp('monto').getValue()!='' && 
										Ext.getCmp('monobjret').getValue()!='')
								{
									valido = true;
								}
							}
							if(Ext.getCmp('codope').getValue()=='RE'){
								if(Ext.getCmp('ctaban').getValue()!='' && Ext.getCmp('codigoproben').getValue()!='' &&
								Ext.getCmp('codban').getValue()!='' && Ext.getCmp('numdoc').getValue()!='' &&
								Ext.getCmp('conmov').getValue()!='' && Ext.getCmp('monto').getValue()!='' && 
								Ext.getCmp('monobjret').getValue()!='')
								{
									valido = true;
								}
							}
							if(valido){
								if(Ext.getCmp('monobjret').getValue()>Ext.getCmp('monto').getValue()){
									Ext.MessageBox.show({
										title:'Mensaje',
										msg:'El monto objeto retención no puede ser mayor al monto',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
								}
								else{
									AgregarContable();
								}
							}
							else{
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:'Complete los datos del Movimiento',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
						}
					}
				}
				},
				{
				text:"<H1>Eliminar detalle Contable</H1>",
		        tooltip:'Eliminar',
		        iconCls:'remover',
		        id:'remover',
		        handler: function(){
	  				arreglo = gridDetallesContables.getSelectionModel().getSelections();
	  				if(arreglo.length>0){
			  			for(var j=arreglo.length-1; j>=0; j--){
			  				gridDetallesContables.getStore().remove(arreglo[j]);
				  		}
			  			AcumularTotalesContables();
		  			}
	  				else{
	  					Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar los registros a Eliminar!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	  				}
				}
				}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	function MostrarDebHab(valor){
		if(valor=='D'){
			return 'Debe';
		}
		else{
			return 'Haber';
		}
	}
//----------------------------------------------------------------------------------------------------------------------------------
	frmTotalPresupuesto = new Ext.form.FieldSet({
		width: 280,
		height: 47,
		style: 'position:absolute;left:630px;top:739px',
		frame: true,
		autoScroll:false,
		cls:'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth:100,
						items: [{
								xtype:"textfield",
								fieldLabel:'Total Presupuesto',
								labelSeparator:'',
								id:'totalpresupuesto',
								width:150
							}]
					}]
			}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL INGRESO
//**********************************************************************************************************************************
	frmTotalIngreso = new Ext.form.FieldSet({
		width: 280,
		height: 47,
		style: 'position:absolute;left:630px;top:739px',
		frame: true,
		autoScroll:false,
		cls:'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth:100,
						items: [{
								xtype:"textfield",
								fieldLabel:'Total Ingreso',
								labelSeparator:'',
								id:'totalingreso',
								width:150
							}]
						}]
					}]
		});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL CONTABLE
//**********************************************************************************************************************************
	frmTotalContable = new Ext.form.FieldSet({
		width: 280,
		height: 98,
		style: 'position:absolute;left:630px;top:1064px',
		frame: true,
		autoScroll:false,
		cls:'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{
								xtype:"textfield",
								fieldLabel: 'Total Debe',
								labelSeparator:'',
								id:'nctotaldeb',
								width:150
							}]
					}]
				},
				{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{												
								xtype:"textfield",
								fieldLabel: 'Total Haber',
								labelSeparator:'',
								id:'nctotalhab',
								width:150
							}]
						}]
				},
				{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{
								xtype:"textfield",
								fieldLabel: 'Diferencia',
								labelSeparator:'',
								id:'ncdif',
								width:150
							}]
						}]
				}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO MOVIMIENTOS BANCARIOS
//**********************************************************************************************************************************
	var operacion = [ 
					['Nota Débito','ND'], 
					['Nota Crédito','NC'],
					['Depósito','DP'],
					['Retiro','RE'],
					['Cheque','CH']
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
		defaultvalue:'',
		allowBlank:false,
		listeners: {
					'select': function(){	
						llenarComboAceptacion();
						Ext.getCmp('codtipcon').reset();
						llenarComboConcepto();
						if(this.getValue()=='NC')
						{	
							Ext.getCmp('numordpagmin').reset();
							Ext.getCmp('numordpagmin').enable();
							Ext.getCmp('btnBuscarOP').disable();
							Ext.getCmp('codtipfon').reset();
							Ext.getCmp('codtipfon').enable();
							Ext.getCmp('btnBuscarTF').enable();
							Ext.getCmp('codafect').reset();
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').reset();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('estmovint').enable();
							Ext.getCmp('estmovcob').enable();
							Ext.getCmp('blNCo').enable();
							Ext.getCmp('blAMo').enable();
							Ext.getCmp('tranoreglib').enable();
							frmTotalPresupuesto.hide();
							frmTotalIngreso.show();
							
							if(typeof(gridDetallesIngresos) == 'object' && gridDetallesIngresos != null)
							{
								gridDetallesGastos.hide();
								gridDetallesIngresos.store.removeAll();
								frmMovimientoBanco.add(gridDetallesIngresos);
								gridDetallesIngresos.show();
							}
														
							if(typeof(gridDetallesContables) == 'object' && gridDetallesContables != null)
							{  
								gridDetallesContables.store.removeAll();
								frmMovimientoBanco.add(gridDetallesContables);
								gridDetallesContables.show();
							}
							
							frmMovimientoBanco.add(frmTotalIngreso);
							frmTotalContable.show();
							frmMovimientoBanco.add(frmTotalContable);
							frmMovimientoBanco.doLayout();
						}
						else if(this.getValue()=='ND')
						{
							Ext.getCmp('numordpagmin').reset();
							Ext.getCmp('numordpagmin').disable();
							Ext.getCmp('btnBuscarOP').enable();
							Ext.getCmp('codtipfon').reset();
							Ext.getCmp('codtipfon').disable();
							Ext.getCmp('btnBuscarTF').disable();
							Ext.getCmp('codafect').reset();
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').reset();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('estmovint').disable();
							Ext.getCmp('estmovcob').disable();
							Ext.getCmp('blNCo').enable();
							Ext.getCmp('blAMo').enable();
							Ext.getCmp('tranoreglib').enable();
							frmTotalIngreso.hide();
							frmTotalPresupuesto.show();
								
							if(typeof(gridDetallesGastos) == 'object' && gridDetallesGastos != null)
							{  
								gridDetallesIngresos.hide();
								gridDetallesGastos.store.removeAll();
								frmMovimientoBanco.add(gridDetallesGastos);
								gridDetallesGastos.show();
							}
							
							if (typeof(gridDetallesContables) == 'object' && gridDetallesContables != null)
							{  
								gridDetallesContables.store.removeAll();
								frmMovimientoBanco.add(gridDetallesContables);
								gridDetallesContables.show();
							}
							
							frmMovimientoBanco.add(frmTotalPresupuesto);
							frmTotalContable.show();
							frmMovimientoBanco.add(frmTotalContable);
							frmMovimientoBanco.doLayout();
						}
						else if(this.getValue()=='DP')
						{	
							Ext.getCmp('numordpagmin').reset();
							Ext.getCmp('numordpagmin').enable();
							Ext.getCmp('btnBuscarOP').disable();
							Ext.getCmp('codtipfon').reset();
							Ext.getCmp('codtipfon').enable();
							Ext.getCmp('btnBuscarTF').enable();
							Ext.getCmp('codafect').reset();
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').reset();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('estmovint').disable();
							Ext.getCmp('estmovcob').disable();
							Ext.getCmp('blNCo').enable();
							Ext.getCmp('blAMo').enable();
							Ext.getCmp('tranoreglib').enable();
							frmTotalIngreso.show();
							frmTotalPresupuesto.hide();

							if(typeof(gridDetallesIngresos) == 'object' && gridDetallesIngresos != null)
							{
								gridDetallesGastos.hide();
								gridDetallesIngresos.store.removeAll();
								frmMovimientoBanco.add(gridDetallesIngresos);
								gridDetallesIngresos.show();
							}
							
							if(typeof(gridDetallesContables) == 'object' && gridDetallesContables != null)
							{  
								gridDetallesContables.store.removeAll();
								frmMovimientoBanco.add(gridDetallesContables);
								gridDetallesContables.show();
							}
							
							frmMovimientoBanco.add(frmTotalPresupuesto);
							frmTotalContable.show();
							frmMovimientoBanco.add(frmTotalContable);
							frmMovimientoBanco.doLayout();
						}
						else if(this.getValue()=='RE')
						{
							Ext.getCmp('numordpagmin').reset();
							Ext.getCmp('numordpagmin').disable();
							Ext.getCmp('btnBuscarOP').disable();
							Ext.getCmp('codtipfon').reset();
							Ext.getCmp('codtipfon').disable();
							Ext.getCmp('btnBuscarTF').disable();
							Ext.getCmp('codafect').reset();
							Ext.getCmp('codafect').disable();
							Ext.getCmp('chevau').reset();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('estmovint').disable();
							Ext.getCmp('estmovcob').disable();
							Ext.getCmp('blNCo').enable();
							Ext.getCmp('blAMo').enable();
							Ext.getCmp('tranoreglib').disable();
							frmTotalIngreso.hide();
							frmTotalPresupuesto.show();
							
							if(typeof(gridDetallesGastos) == 'object' && gridDetallesGastos != null)
							{  
								gridDetallesIngresos.hide();
								gridDetallesGastos.store.removeAll();
								frmMovimientoBanco.add(gridDetallesGastos);
								gridDetallesGastos.show();
							}
							
							if(typeof(gridDetallesContables) == 'object' && gridDetallesContables != null)
							{  
								gridDetallesContables.store.removeAll();
								frmMovimientoBanco.add(gridDetallesContables);
								gridDetallesContables.show();
							}
							
							frmMovimientoBanco.add(frmTotalPresupuesto);
							frmTotalContable.show();
							frmMovimientoBanco.add(frmTotalContable);
							frmMovimientoBanco.doLayout();	
						}
						else if(this.getValue()=='CH')
						{
							llamarVoucher();
							Ext.getCmp('numordpagmin').reset();
							Ext.getCmp('numordpagmin').disable();
							Ext.getCmp('btnBuscarOP').enable();
							Ext.getCmp('codtipfon').reset();
							Ext.getCmp('codtipfon').disable();
							Ext.getCmp('btnBuscarTF').disable();
							Ext.getCmp('codafect').reset();
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').reset();
							Ext.getCmp('chevau').enable();
							Ext.getCmp('estmovint').disable(); //blInt
							Ext.getCmp('estmovcob').disable(); //blCob
							Ext.getCmp('blNCo').enable();
							Ext.getCmp('blAMo').enable();
							Ext.getCmp('tranoreglib').disable(); //blTNR
							frmTotalIngreso.hide();
							frmTotalPresupuesto.show();
							
							if(typeof(gridDetallesGastos) == 'object' && gridDetallesGastos != null)
							{  
								gridDetallesIngresos.hide();
								gridDetallesGastos.store.removeAll();
								frmMovimientoBanco.add(gridDetallesGastos);
								gridDetallesGastos.show();
							}
							
							if(typeof(gridDetallesContables) == 'object' && gridDetallesContables != null)
							{  
								gridDetallesContables.store.removeAll();
								frmMovimientoBanco.add(gridDetallesContables);
								gridDetallesContables.show();
							}
							
							frmMovimientoBanco.add(frmTotalPresupuesto);
							frmTotalContable.show();
							frmMovimientoBanco.add(frmTotalContable);
							frmMovimientoBanco.doLayout();
						}
				}
			}
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
//Creando el campo de tipo fondo
	var tipo_fondo = Ext.data.Record.create([
						{name: 'codtipfon'},
						{name: 'codemp'},
						{name: 'dentipfon'},
						{name: 'porrepfon'}
				]);
	
	var dstipofondo = new Ext.data.Store({
					  	reader: new Ext.data.JsonReader({
					  	root: 'raiz',             
					 	id: "id"},tipo_fondo)
	  			});
						
	var cmtipofondo = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true, dataIndex: 'codtipfon'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'dentipfon'}
				]);
	//fin del campo de tipo de fondo
	
	//componente campocatalogo para el campo tipo de fondo 
	cmbtipofondo = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Tipo Fondo</H1>",
		id: 'catalogotipofondo',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dstipofondo,
		colmodelocat: cmtipofondo,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_tipofondo'",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'c_codtipfon',valor:'codtipfon'},
		           {etiqueta:'Denominaci&#243;n',id:'d_dentipfon',valor:'dentipfon'}],
		posicion:'position:absolute;left:5px;top:30px',
		idboton:'btnBuscarTF',
		tittxt:'Tipo de Fondo',
		idtxt:'codtipfon',
		campovalue:'codtipfon',
		anchoetiquetatext:100,
		anchotext:150,
		anchocoltext:0.31,
		idlabel:'dentipfon',
		labelvalue:'dentipfon',
		anchocoletiqueta:0.60,
		anchoetiqueta:300,
		anchofieldset: 850,
		tipbus:'P',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'----',
		allowblank:true,
		validarMostrar:1,
		fnValidarMostrar: validarOrdenpagoMin,
		msjValidarMostrar: ''
	});
	
	//fin componente para el campo de tipo de fondo 
//----------------------------------------------------------------------------------------------------------------------------------	
	//creando store para la afectacion
	var reAfectacion = Ext.data.Record.create([
          {name: 'operacion'},
          {name: 'denominacion'}
     ]);
	
	dsAfectacion =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reAfectacion)				
	});
	//fin creando store para el combo afectacion
	
	//creando objeto combo afectacion
	cmbafectacion = new Ext.form.ComboBox({
		store: dsAfectacion,
		labelSeparator :'',
		fieldLabel:'Afectaci&#243;n',
		displayField:'denominacion',
		valueField:'operacion',
		name: 'afectacion',
		width:250,
		listWidth: 250, 
		id:'codafect',
		typeAhead: true,
		editable:false,
		binding:true,
		defaultvalue:'---',
		emptyText:'----Seleccione----',
		allowBlank:true,
		selectOnFocus:true,
		mode:'local',
		triggerAction:'all',
		valor:'',
		listeners: {}
	});
	//Fin creando objeto combo afectacion

	//Funcion que agrega los datos al combo de afectacion
    function llenarComboAceptacion()
	{
    	var myJSONObject ={
				"operacion": 'catalo_afectacion',
				"codope"   : Ext.getCmp('codope').getValue(),
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosafec = resultado.responseText;
				if(datosafec!='')
				{
					var DatosAfec = eval('(' + datosafec + ')');
				}
				dsAfectacion.loadData(DatosAfec);
			}//fin del success
		});//fin del ajax request	
	}
    //----------------------------------------------------------------------------------------------------------------------------------

    //creando store para el tipo concepto
	var reConcepto = Ext.data.Record.create([
        {name:'codconmov'},
        {name:'denconmov'}
    ]);

    dsConcepto =  new Ext.data.Store({
    	reader: new Ext.data.JsonReader({root: 'raiz',id: "codconmov"},reConcepto)
    });

    cmbtipoconcepto = new Ext.form.ComboBox({
    	store:dsConcepto,
    	fieldLabel:'Tipo Concepto',
    	displayField:'denconmov',
    	valueField : 'codconmov',
    	name: 'concepto',
    	labelSeparator :'',
    	id:'codtipcon',
    	width:200,
    	typeAhead: true,
    	emptyText:'--- Seleccione ---',
    	triggerAction:'all',
    	forceselection:true,
    	binding:true,
		editable:false,
		hiddenvalue:'',
		allowBlank:true,
		defaultvalue:'---',
    	mode:'local'
    });
    
    function llenarComboConcepto()
	{
		var myJSONObject ={
				"operacion": 'comboconcepto',
				"mov":Ext.getCmp('codope').getValue(),
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : rutae,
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
		anchoven: 480,
		altoven: 470,
		datosgridcat: dsbanco,
		colmodelocat: cmbanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
		//rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
		           {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
        posicion:'position:absolute;left:5px;top:120px',
        idboton:'btnBanco',
        tittxt:'Banco',
        idtxt:'codban',
        campovalue:'codban',
        anchoetiquetatext:100,
        anchotext:150,
        anchocoltext:0.31,
        idlabel:'nomban',
        labelvalue:'nomban',
        anchocoletiqueta:0.60,
        anchoetiqueta:300,
        anchofieldset:850,
        tipbus:'L',
        binding:'C',
        hiddenvalue:'',
        defaultvalue:'',
        allowblank:false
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
		{name: 'status'},
	]);
	
	var dsctabanco = new Ext.data.Store({
		reader: new Ext.data.JsonReader({
			root: 'raiz',             
			id: "id"},ctabanco)
	});
						
	var cmctabanco = new Ext.grid.ColumnModel([
        {header: "<H1 align='center'>C&#243;digo</H1>", width: 70, sortable: true, dataIndex: 'ctaban'},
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
		posicion:'position:absolute;left:5px;top:150px',
		idboton:'btnCtaBanco',
		tittxt:'Cuenta',
		idtxt:'ctaban',
		campovalue:'ctaban',
		anchoetiquetatext:100,
		anchotext:190,
		anchocoltext:0.36,
		idlabel:'dencta',
		labelvalue:'dencta',
		anchocoletiqueta:0.54,
		anchoetiqueta:260,
		anchofieldset:850,
		tipbus:'P',
		binding:'C',
		arrtxtfiltro:['codban'],
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:false,
		validarMostrar:1,
		fnValidarMostrar: validarCatalogoBanco,
		msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta',
		onAceptar:true,
		fnOnAceptar:buscarSaldo,
		datosocultos:1,
		camposocultos:['sc_cuenta','status'],
	});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
//**********************************************************************************************************************************
//Creacion del formulario movimiento banco
	var Xpos = ((screen.width/2)-(475));
	frmMovimientoBanco = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 500,
		title: "<H1 align='center'>Movimientos Bancarios</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:10px',
				border:true,
				width: 900,
				cls :'fondo',
				height: 445,
				items: [{
						style:'position:absolute;left:15px;top:10px',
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
						style:'position:absolute;left:350px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'N&#176; Orden Pago Ministerio',
										name:'numordpagmin',
										id:'numordpagmin',
										width:130,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'-',
										allowBlank:true,
										readOnly:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},
						{
						style:'position:absolute;left:642px;top:10px',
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
											if(Ext.getCmp('codope').getValue()=='')
											{
												Ext.Msg.show({
													title:'Mensaje',
													msg:'Debe seleccionar el Tipo de Operaci&#243;n',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
											else{
												status = Ext.getCmp('estmov').getValue();
												codope = Ext.getCmp('codope').getValue();
												if(codope=='CH' || codope=='ND')
												{
													if(status!='C' && status!='O' && status!='A')
													{
														if(status!='P')
														{
															CatalogoNumOrdPagMin();
														}
														else
														{
															Ext.MessageBox.show({
																title:'Advertencia',
																msg:'No puede realizar esta operacion el movimiento ya fue Procesado',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.WARNING
															});	
														}
													}
													else
													{
														Ext.MessageBox.show({
															title:'Advertencia',
															msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});		
													}
												}
												else
												{
													Ext.MessageBox.show({
														title:'Advertencia',
														msg:'Catálogo solamente habilitado para operaciones CH=Cheque y ND=Nota de Débito !!!',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.WARNING
													});	
												}
											 }
										}
									}]
								}]
						},
						cmbtipofondo.fieldsetCatalogo,
						{
						style:'position:absolute;left:15px;top:70px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmbafectacion]
								}]
						},
						{
						style:'position:absolute;left:15px;top:100px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmbtipoconcepto]
								}]
						},
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:660px;top:130px',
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
										name:'fechamov',
										id:'fecmov',
										value: new Date().format('Y-m-d'),
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'1900-01-01',
										allowBlank:false,
										autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
							}]
						},			
						{
						style:'position:absolute;left:660px;top:160px',
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								style:'font-weight:bold',							 
								fieldLabel:'Disponible',
								name:'disponible',
								id:'dispmov', 
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						},
						{
						style:'position:absolute;left:15px;top:190px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Documento',
										name:'documento',
										id:'numdoc',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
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
						style:'position:absolute;left:660px;top:190px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Contable',
										name:'contable',
										id:'sc_cuenta',  
										width:150,
										readOnly:true,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						}, 
						{
						style:'position:absolute;left:15px;top:220px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'N&#176; Carta Orden',
										name:'numcartaord',
										id:'numcarord',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true
									}]	
							}]
						},
						{
						style:'position:absolute;left:350px;top:220px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"checkbox",
										fieldLabel:'Imprimir Carta Orden',
										labelSeparator:'',
										id: 'impcarord', // FALTA ID CORRECTO
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false,
										listeners: 
										{							//CHEQUEAR VALIDACION DE CHECK IMPRIMIR
											'check': function(objchk,checkeado)
											{	
												if(Ext.getCmp('numcarord').getValue()=='')
												{	
													Ext.Msg.show({
														title:'Mensaje',
														msg: 'Este estatus es solo para Carta Orden',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});	
													Ext.getCmp('impcarord').setValue(false);
												}
												else{
													Ext.getCmp('impcarord').enable();
												}
											}
										}
										}]
								}]
						},
						{
						style:'position:absolute;left:660px;top:220px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Voucher',
										name:'voucher',
										id:'chevau',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:250px',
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
										width:765,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '300', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
									}]
						}]
						},
						{
						style:'position:absolute;left:15px;top:280px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto Anulacion',
										name:'conceanula',
										id:'conanu',
										width:735,
										binding:true,
										readOnly:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:315px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										fieldLabel:'Tipo Destino',
										columns: [100, 100, 100],
										id:'tipo_destino',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										items: [{
												boxLabel: "Proveedor", 
												name: "rbstipodes", 
												inputValue: 'P', 
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															if(!busco){
				//												if(Ext.getCmp('estciescg').getValue()=='1'){
																	if(status=='C' && status=='O' && status=='A'){
																		Ext.MessageBox.show({
																			title:'Mensaje',
																			msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado !!!',
																			buttons: Ext.Msg.OK,
																			icon: Ext.MessageBox.INFO
																		});
																	}
																	else if(status=='P'){
																		Ext.MessageBox.show({
																			title:'Mensaje',
																			msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
																			buttons: Ext.Msg.OK,
																			icon: Ext.MessageBox.INFO
																		});
																	}
																	else{
																		CatalogoProveedores();
																	}
															}																		
														}
													}
												}
												},
												{
												boxLabel: "Beneficiario", 
												name: "rbstipodes", 
												inputValue: 'B',
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															if(!busco){
				//												if(Ext.getCmp('estciescg').getValue()=='1'){
																	if(status=='C' && status=='O' && status=='A'){
																		Ext.MessageBox.show({
																			title:'Mensaje',
																			msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado !!!',
																			buttons: Ext.Msg.OK,
																			icon: Ext.MessageBox.INFO
																		});
																	}
																	else if(status=='P'){
																		Ext.MessageBox.show({
																			title:'Mensaje',
																			msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
																			buttons: Ext.Msg.OK,
																			icon: Ext.MessageBox.INFO
																		});
																	}
																	else{
																		CatalogoBeneficiarios();
																	}
															}
														}
													}
												}
												},
												{
												boxLabel: "Ninguno", 
												name: "rbstipodes", 
												inputValue: 'N',
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															Ext.Msg.show({
																title:'Mensaje',
																msg:'Debe seleccionar un Proveedor / Beneficiario',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});
														}
													}
												}
												}]
										}]
								}]
						},
						{
						xtype: 'hidden',
						id: 'status',
						binding:true,
						defaultvalue:'-'
						},
						{
						xtype: 'hidden',
						id: 'cod_pro',
						binding:true,
						hiddenvalue:'',
						allowBlank:true,
						defaultvalue:'----------'
						},
						{
						xtype: 'hidden',
						id: 'ced_bene',
						binding:true,
						hiddenvalue:'',
						allowBlank:true,
						defaultvalue:'----------'
						},
						{
						xtype: 'hidden',
						id: 'reporte',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						style:'position:absolute;left:384px;top:315px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:40,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'codigo',
										id:'codigoproben',		//ID INCORRECTO
										width:150,
										readOnly:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
						},
						{
						style:'position:absolute;left:550px;top:315px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:40,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'nombre',
										id:'nomproben',		//ID INCORRECTO
										width:290,
										binding:true,
										hiddenvalue:'',
										readOnly:true,
										defaultvalue:'',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
						},
						{	
						style:'position:absolute;left:15px;top:350px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Monto',
										name:'montomov',
										id:'monto',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0,00',
										allowBlank:false,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
												Ext.getCmp('monobjret').setValue(valor);
												if(gridDetallesContables.getStore().getCount()!=0){
													gridDetallesContables.store.each(function (reDetCon){
														if(reDetCon.get('scg_cuenta')==Ext.getCmp('sc_cuenta').getValue()){
															reDetCon.set('monto',valor);
														}
													})
													AcumularTotalesContables();
												}
											},
											'focus':function(objeto)
											{
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
										}
								}]
							}]
						},
						{
						style:'position:absolute;left:374px;top:350px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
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
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											  
											},
											'focus':function(objeto)
											{
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
										}
									}]
								}]
						},
						{
						style:'position:absolute;left:630px;top:350px',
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
										readOnly:true,
										binding:true,
										hiddenvalue:'',
										value:'0,00',
										defaultvalue:'0,00',
										allowBlank:true
									}]
						}]
						},
						{
						xtype: 'hidden',
						id: 'estmodest',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'estpreing',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'loncodestpro1',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'loncodestpro2',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'loncodestpro3',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'loncodestpro4',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'loncodestpro5',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						}, 
						{
						xtype: 'hidden',
						id: 'contintmovban',
						binding:true,
						defaultvalue:'',
						allowBlank:true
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
						id: 'reportech',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'reportechanu',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'reportecarord',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'reportemovbco',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						}, 
						{
						xtype: 'hidden',
						id: 'estmov',
						binding:true,
						defaultvalue:'N',
						allowBlank:true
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
						defaultvalue:'N',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'hidcodfuefin',
						binding:true,
						defaultvalue:'--',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'codfuefin',
						binding:true,
						defaultvalue:'--',
						allowBlank:true
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:100px;top:410px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'checkbox',
										labelSeparator :'',
										fieldLabel: 'Interes',
										id: 'estmovint',
										inputValue:'1',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
										listeners: 
										{							
											'check': function(objchk,checkeado)
											{
												Ext.getCmp('estmovint').setValue(true);
											}
										}
									}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:215px;top:410px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'checkbox',
										labelSeparator :'',
										fieldLabel: 'Cobranza',
										id: 'estmovcob',
										binding:true,
										inputValue:'1',
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
										listeners: 
										{							
											'check': function(objchk,checkeado)
											{
												Ext.getCmp('estmovcob').setValue(true);
											}
										}
									}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:315px;top:410px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype: 'checkbox',
										labelSeparator :'',
										fieldLabel: 'No Contabilizable',
										id: 'blNCo',
										inputValue:'1',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
										listeners: 
										{							
											'check': function(objchk,checkeado)
											{
												if(Actualizar)
												{
													if(Ext.getCmp('estmov').getValue()=='L'){
														Ext.MessageBox.show({
															title:'Advertencia',
															msg:'El movimiento posee detalles contables, no puede tildar esta opción',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blNCo').setValue(true);
													}
													if((Ext.getCmp('estmov').getValue()=='C')||(Ext.getCmp('estmov').getValue()=='O')
												    		||(Ext.getCmp('estmov').getValue()=='A'))
												  	{
												    	Ext.MessageBox.show({
															title:'Advertencia',
															msg:'El estatus no puede ser modificado nuevamente',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blNCo').setValue(false);
													}
												}
												else
												{
													if(Ext.getCmp('estmov').getValue()=='L')
												  	{
														Ext.MessageBox.show({
															title:'Advertencia',
															msg:'El estatus no puede ser modificado nuevamente',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blNCo').setValue(true);
													}
												    if((Ext.getCmp('estmov').getValue()=='C')||(Ext.getCmp('estmov').getValue()=='O')
												    		||(Ext.getCmp('estmov').getValue()=='A'))
												  	{
												    	Ext.MessageBox.show({
															title:'Advertencia',
															msg:'El estatus no puede ser modificado nuevamente',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blNCo').setValue(false);
													}
												    else
												    {
												    	Ext.getCmp('estmov').setValue('L');
												    }
												}
											}
										}
									}]
								}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:460px;top:410px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 110,
								items: [{
										xtype: 'checkbox',
										labelSeparator :'',
										fieldLabel: 'Anular Movimiento',
										id: 'blAMo',
										inputValue:'1',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
										listeners: 
										{							
											'check': function(objchk,checkeado)
											{
												if(Actualizar)
												{
													if(Ext.getCmp('estmov').getValue()=='L')
													{
														Ext.MessageBox.show({
														title:'Advertencia',
														msg:'No puede tildar este estatus en movimientos No Contabilizables',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blAMo').setValue(false);
													}
													if((Ext.getCmp('estmov').getValue()=='C')||(Ext.getCmp('estmov').getValue()=='O')
												    		||(Ext.getCmp('estmov').getValue()=='A'))
												  	{
												    	Ext.MessageBox.show({
															title:'Advertencia',
															msg:'El estatus no puede ser modificado nuevamente',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blAMo').setValue(false);
													}
												}
												else
												{
													if(Ext.getCmp('estmov').getValue()=='L')
												  	{
														Ext.MessageBox.show({
															title:'Advertencia',
															msg:'No puede tildar este estatus en movimientos No Contabilizables',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.WARNING
														});
														Ext.getCmp('blAMo').setValue(false);
													}
													else
													{
														Ext.getCmp('blAMo').setValue(true);
													}
												}
											}
										}
									}]
								}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:615px;top:410px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 220,
								items: [{
										xtype: 'checkbox',
										labelSeparator :'',
										fieldLabel: 'Transacciones no Registradas en el libro',
										id: 'tranoreglib', //esttra
										inputValue:'1',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
										listeners: 
										{							
											'check': function(objchk,checkeado)
											{
												Ext.getCmp('tranoreglib').setValue(true);
											}
										}
									}]
							}]
						}]
				}]
		});
		verificarEstatus();
		buscarReporteChCfg();
		buscarReporteChAnuCfg();
		buscarReporteCarOrdCfg();
		buscarReporteMovBcoCfg();
		verificarEstcieSpg();
		verificarEstcieSpi();
		verificarEstcieScg();
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstcieSpg()
{
	var myJSONObject = {
			"operacion":"verificar_estatus_ciespg" 
	};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_emision_chq.php',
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
		url: '../../controlador/scb/sigesp_ctr_scb_emision_chq.php',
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
		url: '../../controlador/scb/sigesp_ctr_scb_emision_chq.php',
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
function llenar_campo_numdoc(campo)
{
	var myJSONObject = {
			"operacion" :'llenar_numdoc',
			"numdoc"    : campo
	};
	var ObjSon= JSON.stringify(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_emision_chq.php',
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
function buscarReporteChCfg()  
{
	var myJSONObject = {
		"operacion":"buscar_reporte",
		"tipo"     :"CHEQUE_VOUCHER",
		"archivo"  :"sigesp_scb_rpp_voucher_pdf.php"
	};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			var reporte = result.responseText;
			if (reporte != "")
			{
				Ext.getCmp('reportech').setValue(reporte);
			}
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});	
}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarReporteChAnuCfg() 
{
	var myJSONObject = {
		"operacion":"buscar_reporte",
		"tipo"     :"CHEQUE_VOUCHER_ANULADO",
		"archivo"  :"sigesp_scb_rpp_voucher_anulado.php"
	};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			var reporte = result.responseText;
			if (reporte != "")
			{
				Ext.getCmp('reportechanu').setValue(reporte);
			}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});	
}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarReporteCarOrdCfg() 
{
	var myJSONObject = {
		"operacion":"buscar_reporte",
		"tipo"     :"CARTA_ORDEN",
		"archivo"  :"sigesp_scb_rpp_cartaorden_pdf.php"
	};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var reporte = result.responseText;
				if (reporte != "")
				{
					Ext.getCmp('reportecarord').setValue(reporte);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});	
}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarReporteMovBcoCfg()  
{
	var myJSONObject = {
		"operacion":"buscar_reporte",
		"tipo"     :"MOV_BANCO",
		"archivo"  :"sigesp_scb_rpp_movbanco_pdf.php"
	};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			var reporte = result.responseText;
			if (reporte != "")
			{
				Ext.getCmp('reportemovbco').setValue(reporte);
			}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});	
} 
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
				Ext.getCmp('estmodest').setValue(datajson.raiz.estmodest);
				Ext.getCmp('estpreing').setValue(datajson.raiz.estpreing);
				Ext.getCmp('loncodestpro1').setValue(datajson.raiz.loncodestpro1);
				Ext.getCmp('loncodestpro2').setValue(datajson.raiz.loncodestpro2);
				Ext.getCmp('loncodestpro3').setValue(datajson.raiz.loncodestpro3);
				Ext.getCmp('loncodestpro4').setValue(datajson.raiz.loncodestpro4);
				Ext.getCmp('loncodestpro5').setValue(datajson.raiz.loncodestpro5);
				Ext.getCmp('contintmovban').setValue(datajson.raiz.contintmovban);
				Ext.getCmp('numniv').setValue(datajson.raiz.numniv);
			}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}
//----------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si o no se puede mostrar el catalogo de la fuente de financiamiento
function mostrarCatFueFin()
{
	var unidadOk = true;
	status=Ext.getCmp('estmov').getValue();
	
	if(Ext.getCmp('numniv').getValue()=='3')
	{
		Ext.getCmp('codest10cat').setValue(Ext.getCmp('codest10').getValue());
		Ext.getCmp('codest11cat').setValue(Ext.getCmp('codest11').getValue());
		Ext.getCmp('codest12cat').setValue(Ext.getCmp('codest12').getValue());
		Ext.getCmp('codest13cat').setValue('0000000000000000000000000');
		Ext.getCmp('codest14cat').setValue('0000000000000000000000000');
		Ext.getCmp('estcla1cat').setValue(Ext.getCmp('estcla1').getValue());
	}
	else
	{
		Ext.getCmp('codest10cat').setValue(Ext.getCmp('codest10').getValue());
		Ext.getCmp('codest11cat').setValue(Ext.getCmp('codest11').getValue());
		Ext.getCmp('codest12cat').setValue(Ext.getCmp('codest12').getValue());
		Ext.getCmp('codest13cat').setValue(Ext.getCmp('codest13').getValue());
		Ext.getCmp('codest14cat').setValue(Ext.getCmp('codest14').getValue());
		Ext.getCmp('estcla1cat').setValue(Ext.getCmp('estcla1').getValue());
	}
	if((status!='C')&&(status!='O')&&(status!='A'))
    {
		if((status=='P'))
		{
			unidadOk = false;
		}
    }
	else
	{
		unidadOk = false;
	}
	
	return unidadOk;
} 
//----------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si o no se puede mostrar el catalogo de tipo fondo
	function validarOrdenpagoMin(){
		var unidadOk = true;
		var status = Ext.getCmp('estmov').getValue();
		var codope = Ext.getCmp('codope').getValue();
		if(codope=='DP' || codope=='NC')
		{
			numordpagmin = Ext.getCmp('numordpagmin').getValue();
			if(numordpagmin!='')
			{
				if((status!='C')&&(status!='O')&&(status!='A'))
				{
					if(status=='P')
					{
						Ext.MessageBox.show({
							title:'Advertencia',
							msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.WARNING
						});
						unidadOk = false;
					}
				}
				else
				{
					Ext.MessageBox.show({
						title:'Advertencia',
						msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
					unidadOk = false;
				}
			}
			else
			{
				Ext.MessageBox.show({
					title:'Advertencia',
					msg:'Debe Tipear el No. de Orden de Pago Ministerio !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
				});
				unidadOk = false;
			}
		}
		else
		{
			Ext.MessageBox.show({
				title:'Advertencia',
				msg:'Catálogo solamente habilitado para operaciones DP=Depósito y NC=Nota de Crédito !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.WARNING
			});
			unidadOk = false; 
		}
		return unidadOk;
	}
//---------------------------------------------------------------------------------------------------------------------------------
//funcion que llena el campo voucher cuando la operacion es cheque	
	function llamarVoucher()
	{
		var myJSONObject = {
				"operacion":"buscarvoucher" 
		};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request )
			{ 
				var chevau = result.responseText;
				if (chevau != "")
				{
					chevau=chevau.substring(17,25);
					Ext.getCmp('chevau').setValue(chevau);
				}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});
	}
//---------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//---------------------------------------------------------------------------------------------------------------------------------	
	function CatalogoProveedores()
	{			
		var reVentana = Ext.data.Record.create([
					{name: 'cod_pro'},
					{name: 'nompro'},
					{name: 'dirpro'},
					{name: 'rifpro'},
					{name: 'fecvenrnc'},
					{name: 'codban'},
					{name: 'nomban'},
					{name: 'ctaban'},
					{name: 'dencta'}
		]);
						
		var dsVentana =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
									
		var cmVentana = new Ext.grid.ColumnModel([
				{header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
				{header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
				{header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
				{header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
				{header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'}
		]);
			
		gridVentanaProveedor = new Ext.grid.GridPanel({
			width:650,
			height:270,
			frame:true,
			title:"",
			style: 'position:absolute;left:15px;top:200px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
			cm: cmVentana,
			stripeRows: true,
			viewConfig: {forceFit:true}
		});
		
		gridVentanaProveedor.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = gridVentanaProveedor.getStore().getAt(numFila);
				Ext.getCmp('cod_pro').setValue(registro.get('cod_pro'));
				Ext.getCmp('codigoproben').setValue(registro.get('cod_pro'));
				Ext.getCmp('nomproben').setValue(registro.get('nompro'));
				gridVentanaProveedor.destroy();
				ventanaEstructura.destroy();
				}
			}
		});
			 
		var formVentanaCatalogo= new Ext.FormPanel({
			width: 690,
			height: 515,
			title: '',
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'Datos del Proveedor',
					style: 'position:absolute;left:15px;top:5px',
					border:true,
					height:185,
					cls: 'fondo',
					width:650,
					items:[{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:15px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'C&#243;digo',
											name: 'codigo',
											id: 'codi_pro',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
											changeCheck: function(){
												var textvalor = this.getValue();
												dsVentana.filter('cod_pro',textvalor,true);
												if(String(textvalor) !== String(this.startValue)){
													this.fireEvent('change', this, textvalor, this.startValue);
												} 
											}, 
											initEvents: function(){
												AgregarKeyPress(this);
											}
										}]
								}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:45px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'Nombre',
											name: 'nombre',
											id: 'nombpro',
											width: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_proveedores('nompro',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											}
									}]
								}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:75px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'Direcci&#243;n',
											name: 'direccion',
											id: 'direcpro',
											width: 450,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_proveedores('dirpro',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											}
									}]
								}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:105px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'R.I.F',
											name: 'rif',
											id: 'rifprov',
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_proveedores('rifpro',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											},
										}]
								}]
							},
							{	
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:300px;top:109px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 400,
									items: [{
											xtype: 'label',
											text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
											disabled: true
										}]
									}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:135px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'datefield',
											labelSeparator :'',
											fieldLabel: 'Fecha Desde',
											name: 'fecdesde',
											id: 'fecdes',
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'1900-01-01',
											autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_proveedores('fecvenrnc',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											}
										}]
								}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:300px;top:135px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 80,
									items: [{
											xtype: 'datefield',
											labelSeparator :'',
											fieldLabel: 'Fecha Hasta',
											name: 'fechasta',
											id: 'fechas',
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'1900-01-01',
											autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_proveedores('fecvenrnc',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											}
									}]
								}]
							},
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:560px;top:135px',
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarBene',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function()
											{
												if((Ext.getCmp('codi_pro').getValue() == '') && (Ext.getCmp('nombpro').getValue() == '') 
												&& (Ext.getCmp('direcpro').getValue() == '') && (Ext.getCmp('rifprov').getValue() == '')
												&& (Ext.getCmp('fecdes').getValue() == '') && (Ext.getCmp('fechas').getValue() == ''))
												{
													Ext.Msg.show({
														title:'Mensaje',
														msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
												}
												else{
													obtenerMensaje('procesar','','Buscando Datos');
												
													var codpro  = Ext.getCmp('codi_pro').getValue();
													var nompro  = Ext.getCmp('nombpro').getValue();
													var dirpro  = Ext.getCmp('direcpro').getValue();
													var rifpro  = Ext.getCmp('rifprov').getValue();
													if ((Ext.getCmp('fecdes').getValue() != '') && (Ext.getCmp('fechas').getValue() != '')){
														var fecdes  = Ext.getCmp('fecdes').getValue().format('Y-m-d');
														var fechas  = Ext.getCmp('fechas').getValue().format('Y-m-d');
													}
													else{
													var fecdes = Ext.getCmp('fecdes').getValue();
													var fechas  = Ext.getCmp('fechas').getValue();
													}
																					
													var JSONObject = {
														'operacion'	: 'catalogo',
														'codi_pro'  : codpro,
														'nombpro'   : nompro,
														'direcpro' 	: dirpro,
														'rifprov'   : rifpro,
														'fecdes'   	: fecdes,
														'fechas' 	: fechas
													}			
													var ObjSon = JSON.stringify(JSONObject);
													var parametros = 'ObjSon='+ObjSon; 
													Ext.Ajax.request({
														url : '../../controlador/rpc/sigesp_ctr_rpc_proveedor.php',
														params : parametros,
														method: 'POST',
														success: function ( resultado, request){
															Ext.Msg.hide();
															var datos = resultado.responseText;
															var objetoProveedores = eval('(' + datos + ')');
															if(objetoProveedores!=''){
																if(objetoProveedores!='0'){
																	if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
																		Ext.MessageBox.show({
																			title:'Advertencia',
																			msg:'No existen datos para mostrar',
																			buttons: Ext.Msg.OK,
																			icon: Ext.MessageBox.WARNING
																		});
																		gridVentanaProveedor.store.removeAll();
																	}
																	else{
																		gridVentanaProveedor.store.loadData(objetoProveedores);
																	}
																}
																else{
																	Ext.MessageBox.show({
																		title:'Advertencia',
																		msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.WARNING
																	});
																}
															}
														}	
													});
												}
											}
										}]
								}]
							}]
					},gridVentanaProveedor,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:500px;top:469px', 
					border:false,
					items:[{
							buttons: [{
									text:'Aceptar',  
									handler: function()
									{
									var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
									if(registro!= undefined)
									{
										Ext.getCmp('cod_pro').setValue(registro.get('cod_pro'));
										Ext.getCmp('ced_bene').setValue('----------');
										Ext.getCmp('codigoproben').setValue(registro.get('cod_pro'));
										Ext.getCmp('nomproben').setValue(registro.get('nompro'));
										gridVentanaProveedor.destroy();
										ventanaEstructura.destroy();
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
									text: 'Salir',
									handler: function()
									{
										ventanaEstructura.destroy();
									}
									}]
						}]
					}]
		});
		var ventanaEstructura = new Ext.Window({
			width:704,
			height:543,
			border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			items:[formVentanaCatalogo]
		});
		
		function act_data_store_proveedores(criterio,cadena){
			dsVentana.filter(criterio,cadena);
		}
		ventanaEstructura.show();
	}
	//FIN DEL FORMULARIO CATALOGO PROVEEDORES//
//----------------------------------------------------------------------------------------------------------------------------------
	function CatalogoBeneficiarios()
	{			
		var reVentana = Ext.data.Record.create([
					{name: 'ced_bene'},
					{name: 'nombene'},
					{name: 'apebene'},
					{name: 'dirbene'},
					{name: 'codban'},
					{name: 'nomban'},
					{name: 'ctaban'},
					{name: 'dencta'}
		]);

		var dsVentana =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});

		var cmVentana = new Ext.grid.ColumnModel([
				  {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
				  {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
				  {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
				  {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
		]);

		gridVentanaBeneficiario = new Ext.grid.GridPanel({
			width:550,
			height:270,
			frame:true,
			title:"",
			style: 'position:absolute;left:15px;top:140px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
			cm: cmVentana,
			stripeRows: true,
			viewConfig: {forceFit:true}
		});
			
		gridVentanaBeneficiario.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = gridVentanaBeneficiario.getStore().getAt(numFila);
				Ext.getCmp('codigoproben').setValue(registro.get('ced_bene'));
				Ext.getCmp('ced_bene').setValue(registro.get('ced_bene'));
				Ext.getCmp('nomproben').setValue(registro.get('nombene')+' '+registro.get('apebene'));
				gridVentanaBeneficiario.destroy();
				ventanaEstructura.destroy();
				}
			}
		});

		var formVentanaCatalogo= new Ext.FormPanel({
			width: 590,
			height: 462,
			title: '',
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'Datos del Beneficiario',
					style: 'position:absolute;left:15px;top:5px',
					border:true,
					height:120,
					width:550,
					cls: 'fondo',
					items:[{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:15px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 50,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'C&#243;digo',
											name: 'codigo',
											id: 'cedulabene',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_beneficiarios('ced_bene',v);
												if(String(v) !== String(this.startValue)){
													this.fireEvent('change', this, v, this.startValue);
												} 
											},							 
											initEvents : function(){
												AgregarKeyPress(this);
											}
										}]
								}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:45px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Nombre',
										name: 'nombre',
										id: 'nombrebene',
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
										var v = this.getValue();
										act_data_store_beneficiarios('nombene',v);
										if(String(v) !== String(this.startValue)){
											this.fireEvent('change', this, v, this.startValue);
										} 
									},							 
									initEvents : function(){
										AgregarKeyPress(this);
									}
								}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:75px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Apellido',
										name: 'apellido',
										id: 'apellidobene',
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_beneficiarios('apebene',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
											} 
										},							 
										initEvents : function(){
											AgregarKeyPress(this);
										}
									}]
								}]
						},
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:450px;top:75px',
						border:false,
						items:[{
								layout:"form",
								border:false,
								items:[{					
										xtype: 'button',
										labelSeparator :'',
										fieldLabel: '',
										id: 'btnBuscarBene',
										text: 'Buscar',
										width: 300,
										height: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										iconCls: 'menubuscar',
										handler: function(){
											if ((Ext.getCmp('cedulabene').getValue() == '') && (Ext.getCmp('nombrebene').getValue() == '') && (Ext.getCmp('apellidobene').getValue() == '')){
												Ext.Msg.show({
													title:'Mensaje',
													msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
											else{
												obtenerMensaje('procesar','','Buscando Datos');

												var ced_bene  = Ext.getCmp('cedulabene').getValue();
												var nombene  = Ext.getCmp('nombrebene').getValue();
												var apebene  = Ext.getCmp('apellidobene').getValue();
				
												var JSONObject = {
														'operacion'    : 'buscarBeneficiarios',
														'cedulabene'   : ced_bene,
														'nombrebene'   : nombene,
														'apellidobene' : apebene
												}			
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
													params : parametros,
													method: 'POST',
													success: function ( resultado, request){
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoProveedores = eval('(' + datos + ')');
														if(objetoProveedores!=''){
															if(objetoProveedores!='0'){
																if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
																	Ext.MessageBox.show({
																		title:'Advertencia',
																		msg:'No existen datos para mostrar',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.WARNING
																	});
																	gridVentanaBeneficiario.store.removeAll();
																}
																else{
																	gridVentanaBeneficiario.store.loadData(objetoProveedores);
																}
															}
															else{
																Ext.MessageBox.show({
																	title:'Advertencia',
																	msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.WARNING
																});
															}
														}
													}	
												});
											}
										}
									}]
								}]
						}]
					},gridVentanaBeneficiario,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:400px;top:412px', 
					border:false,
					items:[{
							buttons: [{
							text:'Aceptar',  
							handler: function()
							{
								var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
								if(registro!= undefined)
								{
									Ext.getCmp('codigoproben').setValue(registro.get('ced_bene'));
									Ext.getCmp('ced_bene').setValue(registro.get('ced_bene'));
									Ext.getCmp('nomproben').setValue(registro.get('nombene')+' '+registro.get('apebene'));
									gridVentanaBeneficiario.destroy();
									ventanaEstructura.destroy();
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
							text: 'Salir',
							handler: function()
							{
								ventanaEstructura.destroy();
							}
							}]
						}]
					}]  
		});
		var ventanaEstructura = new Ext.Window({
			width:604,
			height:490,
			border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
			items:[formVentanaCatalogo]
		});
		
		function act_data_store_beneficiarios(criterio,cadena)
		{
			dsVentana.filter(criterio,cadena);
		}
		ventanaEstructura.show();
	}
	//FIN DEL FORMULARIO CATALOGO BENEFICIARIOS//
//----------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si el no. carta orden fue tipeado
	function validarCartaOrden(){
		var unidadOk = true;
		if(Ext.getCmp('numcarord').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoNumOrdPagMin()
{
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco2()
	{
		var unidadOk = true;
		if(Ext.getCmp('catcodban').getValue()==''){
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
		rutacontrolador:rutap,
		//rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban2',valor:'codban'},
		           {etiqueta:'Denominaci&#243;n',id:'nombban2',valor:'nomban'}],
		posicion:'position:absolute;left:5px;top:59px',
		tittxt:'Banco',
		idtxt:'catcodban',
		campovalue:'codban',
		anchoetiquetatext:100,
		anchotext:150,
		anchocoltext:0.33,
		idlabel:'catnomban',
		labelvalue:'nomban',
		anchocoletiqueta:0.55,
		anchoetiqueta:350,
		tipbus:'L',
		binding:'C',
		anchofieldset: 800,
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
		rutacontrolador:rutae,
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco_numpag'",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'ctaiban2',valor:'ctaban'},
		           {etiqueta:'Denominaci&#243;n',id:'deniban2',valor:'dencta'}],
		posicion:'position:absolute;left:5px;top:86px',
		tittxt:'C&#243;digo',
		idtxt:'catctaban',
		campovalue:'ctaban',
		anchoetiquetatext:100,
		anchotext:190,
		anchocoltext:0.36,
		idlabel:'catdencta',
		labelvalue:'dencta',
		anchocoletiqueta:0.55,
		anchoetiqueta:305,
		tipbus:'P',
		binding:'C',
		anchofieldset: 850,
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
		style: 'position:absolute;left:15px;top:180px',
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
				style:'position:absolute;left:15px;top:15px',
				border:true,
				width:750,
				cls :'fondo',
				height:155,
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
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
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
								value: obtenerFechaActual(),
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
						style: 'position:absolute;left:650px;top:120px',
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
											var fecmovpagmin  = Ext.getCmp('catfecmov').getValue().format('Y-m-d');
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
												url : rutae,
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoMovbcopagmin = eval('(' + datos + ')');
													if(objetoMovbcopagmin!=''){
														if(objetoMovbcopagmin!='0'){
															if(objetoMovbcopagmin.raiz == null || objetoMovbcopagmin.raiz ==''){
																Ext.MessageBox.show({
																	title:'Advertencia',
																	msg:'No existen datos para mostrar',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.WARNING
																});
															}
															else{
																gridBuscarNumOrdPagMin.store.loadData(objetoMovbcopagmin);
															}
														}
														else{
															Ext.MessageBox.show({
																title:'Advertencia',
																msg:'Debe configurar datos en Empresa',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.WARNING
															});
														}
													}
												}	
											});
										}
									}]
							}]
						}]
				},gridBuscarNumOrdPagMin,
				{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:600px;top:380px', 
				border:false,
				items:[{
					buttons: [{
						text:'Aceptar',  
						handler: function(){}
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
function CatalogoCtaPresupuestaria(arreglo,arrCod,valoruno,valordos)
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'spg_cuenta'}, 		
	          {name: 'denominacion'},		
	          {name: 'sc_cuenta'},		
			  {name: 'disponible'},		
			  {name: 'status'},		
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>Presupuestaria</H1>", width: 76, sortable: true, align: 'center', dataIndex: 'spg_cuenta'},
	           {header: "<H1 align='center'>Proyecto</H1>", width: 55, sortable: true, dataIndex: 'proyecto', align: 'center'},
	           {header: "<H1 align='center'>Acciones <br> Espec&#237;ficas</H1>", width: 55, sortable: true, dataIndex: 'accesp', align: 'center'},
			   {header: "<H1 align='center'>Otros</H1>", width: 30, sortable: true, dataIndex: 'otros', align: 'center'},
			   {header: "<H1 align='center'>Actividad</H1>", width: 55, sortable: true, dataIndex: 'actividad', align: 'center'},
			   {header: "<H1 align='center'>Unidad <br> Ejecutora</H1>", width: 55, sortable: true, dataIndex: 'unieje', align: 'center'},
			   {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 100, sortable: true, dataIndex: 'denominacion'},
			   {header: "<H1 align='center'>Contable</H1>", width: 55, sortable: true, dataIndex: 'sc_cuenta', align: 'center'},
//			   {header: "<H1 align='center'>Disponible</H1>", width: 50, sortable: true, dataIndex: 'disponible', align: 'center'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaPresup = new Ext.grid.GridPanel({
	 		width:925,
	 		height:190,
			frame:true,
			style: 'position:absolute;left:5px;top:310px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	 gridBuscarCtaPresup.getView().getRowClass = function(record, index)
	 {
		 if(record.data.status!='S')
		 {
			 return 'celda-azul';
		 }
		 else
		 {
			 return 'celda_blanca';
		 }
	 }
		
	 gridBuscarCtaPresup.on({
		 'rowdblclick': {
		 fn: function(grid, numFila, evento)
		 {
			 var registro = gridBuscarCtaPresup.getStore().getAt(numFila);
			 if (registro.get('status') != 'S')
			 {
				 Ext.getCmp('ctapresup').setValue(registro.get('spg_cuenta')); 
				 Ext.getCmp('sc_cuengas').setValue(registro.get('sc_cuenta'));
				 Ext.getCmp('estdetgas').setValue(registro.get('status'));
				 gridBuscarCtaPresup.destroy();
				 ventanaCatalogoCtaPresup.destroy();
			 }
			 else
			 {
				 Ext.MessageBox.show({
					 title:'Mensaje',
					 msg:'Debe seleccionar un registro disponible a procesar',
					 buttons: Ext.Msg.OK,
					 icon: Ext.MessageBox.INFO,
				 });
			 }
		 }
	 }
	 });
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarCtaPresup = new Ext.FormPanel({
			width: 950,
			height: 560,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					style: 'position:absolute;left:5px;top:15px',
					border:true,
					width: 925,
					cls:'fondo',
					height: 270,
					items:[{
							style: 'position:absolute;left:15px;top:15px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Proyecto y/o Acciones Centralizadas',
											name:'proyacccen',
											id:'proyacccen',									
											width: 170,
											readOnly:true,
											value: arrCod[0], 
										}]
								}]
							},
							{
							xtype: 'hidden',
							id: 'codestpro1',
							binding:true,
							value:arreglo[0],
							},
							{
							xtype: 'hidden',
							id: 'codestpro2',
							binding:true,
							value:arreglo[1],
							},
							{
							xtype: 'hidden',
							id: 'codestpro3',
							binding:true,
							value:arreglo[2],
							},
							{
							xtype: 'hidden',
							id: 'codestpro4',
							binding:true,
							value:arreglo[3],
							},
							{
							xtype: 'hidden',
							id: 'codestpro5',
							binding:true,
							value:arreglo[4],
							},
							{
							xtype: 'hidden',
							id: 'estcla',
							binding:true,
							value:arreglo[5],
							},
							{
							style: 'position:absolute;left:15px;top:45px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Acciones Espec&#237;ficas',
											name:'accesp',
											id:'accesp',									
											width: 170,
											readOnly:true,
											value: arrCod[1],
										}]
									}]
							},
							{
							style: 'position:absolute;left:15px;top:75px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Otros',
											name:'otros',
											id:'otros',									
											width: 170,
											readOnly:true,
											value: arrCod[2],
											}]
									}]
							},	
							{
							style: 'position:absolute;left:15px;top:105px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Actividad',
											name:'actividad',
											id:'actividad',									
											width: 170,
											readOnly:true,
											value: valoruno,
											}]
									}]
							},
							{
							style: 'position:absolute;left:15px;top:135px',
							layout: "column",
							defaults: {border: false},
							items: [{
								layout: "form",
								border: false,
								labelWidth: 200,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Unidad Ejecutora',
										name:'unieje',
										id:'unieje',									
										width: 170,
										readOnly:true,
										value: valordos,
									}]
							}]
							},	
							{
							style: 'position:absolute;left:15px;top:165px',
							layout: "column",
							defaults: {border: false},
							items: [{
								layout: "form",
								border: false,
								labelWidth: 200,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'C&#243;digo',
										name:'codigopresu',
										id:'codigopresu',									
										width: 170,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
									}]
							},	
							{
							style: 'position:absolute;left:15px;top:195px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Denominaci&#243;n',
											name:'denominacion',
											id:'denominacion',									
											width: 400,
										}]
								}]
							},
							{
							style: 'position:absolute;left:15px;top:225px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Cuenta Contable',
											name:'ctacontable',
											id:'ctacontable',									
											width: 170,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
								}]
							},							
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:830px;top:225px',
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
											handler: function(){
											obtenerMensaje('procesar','','Buscando Datos');
	
											//buscar a solicitudes de ejecucion presupuestaria
											var JSONObject = {
													'operacion' : 'buscar_ctasgas',
													'estmodest' : Ext.getCmp('estmodest').getValue(),
													'codestpro1': Ext.getCmp('codestpro1').getValue(),
													'codestpro2': Ext.getCmp('codestpro2').getValue(),
													'codestpro3': Ext.getCmp('codestpro3').getValue(),
													'codestpro4': Ext.getCmp('codestpro4').getValue(),
													'codestpro5': Ext.getCmp('codestpro5').getValue(),
													'estcla'    : Ext.getCmp('estcla').getValue(),
													'spgcta'   	: Ext.getCmp('codigopresu').getValue(),
													'denctaspg' : Ext.getCmp('denominacion').getValue(),
													'scgcta'   	: Ext.getCmp('ctacontable').getValue()
											}
	
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
												url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
												Ext.Msg.hide();
												var datos = resultado.responseText;
												var objetoMovbco = eval('(' + datos + ')');
												if(objetoMovbco!='')
												{
													gridBuscarCtaPresup.store.loadData(objetoMovbco);
												}
												gridBuscarCtaPresup.store.each(function (reCtaPre){
													reCtaPre.set('proyecto',arrCod[0]);
													reCtaPre.set('accesp',arrCod[1]);
													reCtaPre.set('otros',arrCod[2]);
													reCtaPre.set('actividad',valoruno);
													reCtaPre.set('unieje',valordos);
												})
												}	
											});
											}
									}]
								}]
							}]
					},gridBuscarCtaPresup,
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:765px;top:507px', 
					border:false,
					items:[{
							buttons: [{
								text:'Aceptar',  
								handler: function(){
									var registro = gridBuscarCtaPresup.getSelectionModel().getSelected()
									if (registro.get('status') != 'S')
									{
										Ext.getCmp('ctapresup').setValue(registro.get('spg_cuenta')); 
										Ext.getCmp('sc_cuengas').setValue(registro.get('sc_cuenta'));
										Ext.getCmp('estdetgas').setValue(registro.get('status'));
										gridBuscarCtaPresup.destroy();
										ventanaCatalogoCtaPresup.destroy();
									}
									else
									{
										Ext.MessageBox.show({
											title:'Mensaje',
											msg:'Debe seleccionar un registro disponible a procesar',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO,
										});
									}
								}
							},
								{
									text:'Salir',
									handler:function(){
										ventanaCatalogoCtaPresup.close();
									}
								}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaPresup = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas Presupuestarias de Gasto</H1>",
            width:964,
            height:588,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaPresup]
	
	});
	
	ventanaCatalogoCtaPresup.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS PRESUPUESTARIAS//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCtaIngreso()
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'spi_cuenta'}, 		
			  {name: 'sc_cuenta'},			
			  {name: 'denominacion'},			
			  {name: 'disponible'},
			  {name: 'status'}	
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>Cuenta</H1>", width: 60, sortable: true, dataIndex: 'spi_cuenta'},
			   {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'denominacion'},
			   {header: "<H1 align='center'>Contable</H1>", width: 50, sortable: true, dataIndex: 'sc_cuenta'},
			   {header: "<H1 align='center'>Disponible</H1>", width: 50, sortable: true, dataIndex: 'disponible'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaIngreso = new Ext.grid.GridPanel({
	 		width:750,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:160px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	gridBuscarCtaIngreso.getView().getRowClass = function(record, index)
	{
		if(record.data.status!='S')
		{
			return 'celda-azul';
		}
		else
		{
			return 'celda_blanca';
		}
	}
	
	gridBuscarCtaIngreso.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento)
			{
				var registro = gridBuscarCtaIngreso.getStore().getAt(numFila);
				if (registro.get('status') != 'S')
				{
					Ext.getCmp('ctaingre').setValue(registro.get('spi_cuenta')); 
					Ext.getCmp('sc_cuening').setValue(registro.get('sc_cuenta'));
					Ext.getCmp('estdeting').setValue(registro.get('status'));
					gridBuscarCtaIngreso.destroy();
					ventanaCatalogoCtaIngreso.destroy();
				}
				else
				{
					Ext.MessageBox.show({
						title:'Mensaje',
						msg:'Debe seleccionar un registro disponible a procesar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO,
					});
				}
			}
		}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarCtaIngreso = new Ext.FormPanel({
		width: 800,
		height: 430,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'',
				style: 'position:absolute;left:15px;top:15px',
				border:true,
				width: 750,
				height: 120,
				cls:'fondo',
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
										fieldLabel:'C&#243;digo',
										name:'codigopresu',
										id:'codigopresu',									
										width: 170,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},	
						{
						style: 'position:absolute;left:15px;top:45px',
						layout: "column",
						defaults: {border: false},
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Denominaci&#243;n',
										name:'denominacion',
										id:'denominacion',									
										width: 400
									}]
								}]
						},
						{
						style: 'position:absolute;left:15px;top:75px',
						layout: "column",
						defaults: {border: false},
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Cuenta Contable',
										name:'ctacontable',
										id:'ctacontable',									
										width: 170,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},							
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:650px;top:75px',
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
										handler: function(){
											obtenerMensaje('procesar','','Buscando Datos');
					
											//buscar a solicitudes de ejecucion presupuestaria
					
											var JSONObject = {
													'operacion' : 'buscar_ctasing',
													'estpreing' : Ext.getCmp('estpreing').getValue(),
													'estmodest' : Ext.getCmp('estmodest').getValue(),
													'codestpro1': Ext.getCmp('loncodestpro1').getValue(),
													'codestpro2': Ext.getCmp('loncodestpro2').getValue(),
													'codestpro3': Ext.getCmp('loncodestpro3').getValue(),
													'codestpro4': Ext.getCmp('loncodestpro4').getValue(),
													'codestpro5': Ext.getCmp('loncodestpro5').getValue(),
													'spicta'    : Ext.getCmp('codigopresu').getValue(),
													'denspicta' : Ext.getCmp('denominacion').getValue(),
													'scgcta'    : Ext.getCmp('ctacontable').getValue(),
											}
					
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
												url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoMovbco = eval('(' + datos + ')');
													if(objetoMovbco!='')
													{
														gridBuscarCtaIngreso.store.loadData(objetoMovbco);
													}
												}	
											});
										}
									}]
								}]
						}]
				},gridBuscarCtaIngreso,
				{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:600px;top:370px', 
				border:false,
				items:[{
						buttons: [{
								text:'Aceptar',  
								handler: function(){
									var registro = gridBuscarCtaIngreso.getSelectionModel().getSelected()
									if (registro.get('status') != 'S')
									{
										Ext.getCmp('ctaingre').setValue(registro.get('spi_cuenta'));
										Ext.getCmp('sc_cuening').setValue(registro.get('sc_cuenta'));
										Ext.getCmp('estdeting').setValue(registro.get('status'));
										gridBuscarCtaIngreso.destroy();
										ventanaCatalogoCtaIngreso.destroy();
									}
									else
									{
										Ext.MessageBox.show({
											title:'Mensaje',
											msg:'Debe seleccionar un registro disponible a procesar',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO,
										});
									}
								}
							},
							{
								text:'Salir',
								handler:function(){
								ventanaCatalogoCtaIngreso.close();
							}
							}]
						}]
				}]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaIngreso = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas de Ingreso</H1>",
            width:814,
            height:458,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaIngreso]
	
	});
	
	ventanaCatalogoCtaIngreso.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS INGRESOS//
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
		url: rutap,
		params: parametros,
		method: 'POST',
		success: function ( result, request )
		{ 
			var saldo = result.responseText;
			if (saldo != "")
			{
				Ext.getCmp('dispmov').setValue(saldo);
			}
			else
			{
				Ext.getCmp('dispmov').setValue(0,00);
			}
		},
		failure: function ( result, request)
		{ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});
}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCtaContable()
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
		{name: 'sc_cuenta'},
		{name: 'denominacion'},
		{name: 'estcla'},
		{name: 'status'},	
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	    {header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true, dataIndex: 'sc_cuenta'},
	    {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 100, sortable: true, dataIndex: 'denominacion'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaContable = new Ext.grid.GridPanel({
	 		width:550,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:140px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	gridBuscarCtaContable.getView().getRowClass = function(record, index)
	{
		if(record.data.status!='S')
		{
			return 'celda-azul';
		}
		else
		{
			return 'celda_blanca';
		}
	}
	
	gridBuscarCtaContable.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento)
			{
				var registro = gridBuscarCtaContable.getStore().getAt(numFila);
				if (registro.get('status') != 'S')
				{
					Ext.getCmp('ctaingre').setValue(registro.get('sc_cuenta'));
					gridBuscarCtaContable.destroy();
					ventanaCatalogoCtaContable.destroy();
				}
				else
				{
					Ext.MessageBox.show({
						title:'Mensaje',
						msg:'Debe seleccionar un registro disponible a procesar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO,
					});
				}
			}
		}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarCtaContable = new Ext.FormPanel({
		width: 600,
		height: 400,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'',
				style: 'position:absolute;left:15px;top:15px',
				border:true,
				width: 550,
				height: 110,
				cls:'fondo',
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
										fieldLabel:'Cuenta',
										name:'cuenta',
										id:'cuenta',									
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsBuscar.filter('sc_cuenta',textvalor,true);
												if(String(textvalor) !== String(this.startValue)){
													this.fireEvent('change', this, textvalor, this.startValue);
												} 
										}, 
										initEvents: function(){
											AgregarKeyPress(this);
										}
									}]
								}]
						},	
						{
						style: 'position:absolute;left:15px;top:45px',
						layout: "column",
						defaults: {border: false},
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Denominaci&#243;n',
										name:'denominacion',
										id:'denominacion',									
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off'},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsBuscar.filter('denominacion',textvalor,true);
												if(String(textvalor) !== String(this.startValue)){
													this.fireEvent('change', this, textvalor, this.startValue);
												} 
										}, 
										initEvents: function(){
											AgregarKeyPress(this);
										}
									}]
								}]
						},
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:450px;top:75px',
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
																							
											//busqueda de las cuentas contables
											var JSONObject = {
													'operacion'   : 'buscar_ctascont',
													'cuenta'      : Ext.getCmp('cuenta').getValue(),
													'denominacion': Ext.getCmp('denominacion').getValue()
											}
																
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
												url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoMovbco = eval('(' + datos + ')');
													if(objetoMovbco!='')
													{
														gridBuscarCtaContable.store.loadData(objetoMovbco);
													}
												}	
											});
										}
									}]
								}]
						}]
				},gridBuscarCtaContable,
				{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:400px;top:345px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function(){
								var registro = gridBuscarCtaContable.getSelectionModel().getSelected()
								if (registro.get('status') != 'S')
								{
									Ext.getCmp('ctaingre').setValue(registro.get('sc_cuenta'));
									Ext.getCmp('estdetcon').setValue(registro.get('status'));
									gridBuscarCtaContable.destroy();
									ventanaCatalogoCtaContable.destroy();
								}
								else
								{
									Ext.MessageBox.show({
										title:'Mensaje',
										msg:'Debe seleccionar un registro disponible a procesar',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO,
									});
								}
							}
						},
						{
							text:'Salir',
							handler:function(){
								ventanaCatalogoCtaContable.close();
							}
						}]
				}]
			}]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaContable = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas Contables</H1>",
            width:615, //
            height:428,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaContable]
	
	});
	
	ventanaCatalogoCtaContable.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS CONTABLES//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarPresupuesto()
{
	var fieldSetEstructura = new com.sigesp.vista.comFieldSetEstructuraPresupuesto({
		titform: 'Estructura Presupuestaria',
		style:'position:absolute;left:15px;top:15px',
		mostrarDenominacion:true,
		idtxt:'1'
	});
	//agregarListenersEstructura(fieldSetEstructura);
	
	function retornarValor(){
		if(Ext.getCmp('numniv').getValue()=='3'){
			return 200;
		}
		else{
			return 250;
		}
	}
	
	var valor='CCP';
	if(Ext.getCmp('codafect').getValue()!=''){
		valor=Ext.getCmp('codafect').getValue();
	}

//Creando el campo de fuente de financiamiento
	var fuente_financ = Ext.data.Record.create([
		{name: 'codfuefin'},
		{name: 'denfuefin'}
	]);
	var dsfuentefin =  new Ext.data.Store({
	    reader: new Ext.data.JsonReader({
	    root: 'raiz',             
	    id: "id"},fuente_financ)
	});					
	var colmodelcaFuenteFinanc = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);	
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatFuenteFinanc = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Fuente de Financiamiento</H1>",
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		anchofieldset: 850,
		datosgridcat: dsfuentefin,
		colmodelocat: colmodelcaFuenteFinanc, 
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento','origen_catalogo': 'SCB'",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codff',valor:'codfuefin'},
				   {etiqueta:'Denominaci&#243;n',id:'denff',valor:'denfuefin'}],
		posicion:'position:absolute;left:5px;top:5px',
		tittxt:'Fuente de Financiamiento',
		idtxt:'codfuefin',
		campovalue:'codfuefin',
		anchoetiquetatext:150,
		anchotext:135,
		anchocoltext:0.35,
		idlabel:'denfuefin',
		labelvalue:'denfuefin',
		anchocoletiqueta:0.60,
		anchoetiqueta:235,
		tipbus:'LF', 
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'--',
		allowblank:true,
		arrtxtfiltro:['codest10cat','codest11cat','codest12cat','codest13cat','codest14cat','estcla1cat'],
		validarMostrar:1,
		fnValidarMostrar: mostrarCatFueFin,
		msjValidarMostrar: 'No puede realizar esta operacion el movimiento ya fue Contabilizado, Anulado o Procesado"'
	});
	// fin componente para el campo fuente de financiamiento	
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario de agregar presupuesto
	var frmAgregarPresupuesto = new Ext.FormPanel({
		width: 870,
		height: 505, //500
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items:[
		       fieldSetEstructura.fieldSetEstPre,
		       {
	    	   xtype:"fieldset", 
	    	   title:'',
	    	   style: 'position:absolute;left:0px;top:'+retornarValor()+'px',
	    	   border:true,
	    	   width: 850,
	    	   height: 240,
	    	   cls: 'fondo',
	    	   items:[{
		    		   style:'position:absolute;left:15px;top:45px',
		    		   layout:"column",
		    		   border:false,
		    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   labelWidth:100,
			    			   items: [{
				    				   xtype:"textfield",
				    				   labelSeparator:'',
				    				   fieldLabel:'Cuenta',
				    				   name:'ctapresup',
				    				   id:'ctapresup',
				    				   width:185,
				    				   autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
				    			   }]
		    		   		}]
	    	   		},
	    	   		{
					xtype: 'hidden',
					id: 'codest10cat',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'codest11cat',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'codest12cat',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'codest13cat',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'codest14cat',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'estcla1cat',
					binding:true,
					defaultvalue:'',
					},
					comcampocatFuenteFinanc.fieldsetCatalogo,
		    	   {
					xtype: 'hidden',
					id: 'sc_cuengas',
					binding:true,
					defaultvalue:'',
					},
					{
					xtype: 'hidden',
					id: 'estdetgas',
					binding:true,
					defaultvalue:'',
					},
					{
					style:'position:absolute;left:315px;top:45px',
					layout:"column",
					border:false,
					items: [{
		    			   layout:"form",
		    			   border:false,
		    			   items: [{
			    				   xtype:"button",
			    				   id:'btnBuscarCP',
			    				   iconCls:'menubuscar',
			    				   handler: function(){
			    				   	  var arrEstructura = fieldSetEstructura.obtenerArrayEstructura();
			    				   	  var arrCodigos = fieldSetEstructura.obtenerArrayEstructuraFormato();
			    				   	  if(arrCodigos[0]=='' || arrCodigos[1]=='' || arrCodigos[2]==''){
			    				   		 Ext.Msg.show({
			    				   			 title:'Mensaje',
			    				   			 msg:'Debe completar la programatica',
			    				   			 buttons: Ext.Msg.OK,
			    				   			 icon: Ext.MessageBox.INFO
			    				   		 }); 
			    				   	  }
									  else{
										  if(arrCodigos[3]=='0000000000000000000000000' && arrCodigos[4]=='0000000000000000000000000'){
											  CatalogoCtaPresupuestaria(arrEstructura,arrCodigos,'','');
										  }
										  else{
											  if(arrCodigos[3]=='' || arrCodigos[4]==''){
												  Ext.Msg.show({
													  title:'Mensaje',
													  msg:'Debe completar la programatica',
													  buttons: Ext.Msg.OK,
													  icon: Ext.MessageBox.INFO
												  }); 
						    				  }
											  else{
												  CatalogoCtaPresupuestaria(arrEstructura,arrCodigos,arrCodigos[3],arrCodigos[4]);
											  }
										  }
									  }
								   }
			    			   }]
							}]
		    	   },
		    	   {
	    		   style:'position:absolute;left:15px;top:75px',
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
			    				   name:'docgasto',
			    				   id:'agrdocgasto',											
			    				   width: 185,
			    				   readOnly:true,
			    				   value:Ext.getCmp('numdoc').getValue(),
			    				}]
		    		   }]
		    	   },
		    	   {
	    		   style:'position:absolute;left:15px;top:105px',
	    		   layout:"column",
	    		   defaults:{border: false},
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   labelWidth:100,
		    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Descripci&#243;n',
			    				   name:'desgasto',
			    				   id:'catdesgasto',									
			    				   width: 185,
			    				   value:Ext.getCmp('conmov').getValue(),
			    				   readOnly:true
			    			   }]
		    		   }]
		    	   },
		    	   {
	    		   style:'position:absolute;left:15px;top:135px',
	    		   layout:"column",
	    		   defaults:{border: false},
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   labelWidth:100,
		    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Procedencia',
			    				   name:'progasto',
			    				   id:'catprogasto',										
			    				   width: 185,
			    				   readOnly:true,
									value:'SCBMOV'
			    			   }]
		    		   }]
		    	   },
		    	   {
	    		   style:'position:absolute;left:15px;top:165px',
	    		   layout:"column",
	    		   defaults:{border: false},
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   labelWidth:100,
		    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Operaci&#243;n',
			    				   name:'opegasto',
			    				   id:'catopegasto',										
			    				   width: 185,
			    				   readOnly:true,
			    				   value:valor,
			    			   }]
		    		   }]
		    	   },
		    	   {
	    		   style:'position:absolute;left:15px;top:195px',
	    		   layout:"column",
	    		   defaults:{border: false},
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   labelWidth:100,
		    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Monto',
			    				   name:'mongasto',
			    				   id:'catmongasto',		//ID INCORRECTO									
			    				   width: 185,
			    				   autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
			    				   listeners:{
										'blur':function(objeto)
										{
											var numero = objeto.getValue();
											valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
											objeto.setValue(valor);
										  
										},
										'focus':function(objeto)
										{
											var numero = formatoNumericoEdicion(objeto.getValue());
											objeto.setValue(numero);
										}
									}
			    			   }]
		    		   		}]
		    	   },
		    	   {
	    		   style:'position:absolute;left:315px;top:195px',
	    		   layout:"column",
	    		   border:false,
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   items: [{
			    				   xtype:"button",
			    				   id:'btnaceptar',
			    				   iconCls:'bmenuaceptar',
			    				   handler: function(){
								   if(Ext.getCmp('ctapresup').getValue()=='' && Ext.getCmp('catmongasto').getValue()=='')
			    				   {
			    					   Ext.Msg.show({
			    						   title:'Mensaje',
			    						   msg:'Debe completar todos los datos',
			    						   buttons: Ext.Msg.OK,
			    						   icon: Ext.MessageBox.INFO
			    					   });
			    				   }
			    				   else{
			    					    var arrCodigos = fieldSetEstructura.obtenerArrayEstructuraFormato();
			    					    if(Ext.getCmp('numniv').getValue()=='3'){
			    					    	var valor = arrCodigos[0]+'-'+arrCodigos[1]+'-'+arrCodigos[2];
			    					    }
			    					    else{
			    					    	var valor = arrCodigos[0]+'-'+arrCodigos[1]+'-'+arrCodigos[2]+'-'+arrCodigos[3]+'-'+arrCodigos[4];
			    					    }
			   							var reDetGas = Ext.data.Record.create([
			         						{name: 'sc_cuenta'}, 
			         						{name: 'spg_cuenta'},
			         						{name: 'denominacion'},
			         						{name: 'procede'},
			         						{name: 'operacion'},
			         						{name: 'documento'},
			         						{name: 'monto'},
			         						{name: 'status'}
			         					]);
			   							var detgasInt = new reDetGas({
		   									'sc_cuenta':Ext.getCmp('sc_cuengas').getValue(),
		   									'spg_cuenta':Ext.getCmp('ctapresup').getValue(),
		   									'documento':Ext.getCmp('agrdocgasto').getValue(),
		   									'denominacion':Ext.getCmp('catdesgasto').getValue(),
		   									'procede':Ext.getCmp('catprogasto').getValue(),
		   									'operacion':Ext.getCmp('catopegasto').getValue(),
		   									'monto':Ext.getCmp('catmongasto').getValue(),
		   									'status':Ext.getCmp('estdetgas').getValue(),
		   									'codestpro':valor,
		   									'codestpro1':arrCodigos[0],
		   									'codestpro2':arrCodigos[1],
		   									'codestpro3':arrCodigos[2],
		   									'codestpro4':arrCodigos[3],
		   									'codestpro5':arrCodigos[4],
		   									'estcla':arrCodigos[5],
		   								});
			   							if(gridDetallesGastos.getStore().getCount()==0){
			   								gridDetallesGastos.store.insert(0,detgasInt);
			   							}
			   							else{
			   								if(validarExistenciaRegistroGrid(detgasInt,gridDetallesGastos,'spg_cuenta','spg_cuenta',false)){
			   									gridDetallesGastos.store.insert(0,detgasInt);
			   								}
			   								else{
			   									var encontro = false;
		   										gridDetallesGastos.store.each(function (reDetGas){
			   										if(reDetGas.get('spg_cuenta')==Ext.getCmp('ctapresup').getValue()){
			   											if(reDetGas.get('codestpro')==valor){
			   												encontro = true;
			   												var montouno = parseFloat(ue_formato_operaciones(reDetGas.get('monto')));
				   											var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmongasto').getValue()));
				   											reDetGas.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
			   											}
			   										} 
			   									})
			   									if(!encontro){
			   										gridDetallesGastos.store.insert(0,detgasInt);
			   									}
			   								}
			   							}
			   							var reDetCon = Ext.data.Record.create([
		                                       {name: 'scg_cuenta'}, 
		                                       {name: 'numdoc'},
		                                       {name: 'descripcion'},
		                                       {name: 'procede'},
		                                       {name: 'debhab'},
		                                       {name: 'monto'},
		                                       {name: 'deduccion'},
		                                       {name: 'estatus'}
		                                ]);
										if (trim(Ext.getCmp('codafect').getValue())!='PG')
										{
											var detcondosInt = new reDetCon({
													'scg_cuenta':Ext.getCmp('sc_cuengas').getValue(),
													'numdoc':Ext.getCmp('agrdocgasto').getValue(),
													'descripcion':Ext.getCmp('catdesgasto').getValue(),
													'procede':Ext.getCmp('catprogasto').getValue(),
													'debhab':'D',
													'monto':Ext.getCmp('catmongasto').getValue(),
													'deduccion':'00000'
											});
										}
										else
										{
											detcondosInt=Array();	
										}
										
										if(gridDetallesContables.getStore().getCount()==0){
			   								gridDetallesContables.store.insert(0,detcondosInt);
			   								var detconunoInt = new reDetCon({
		          		    					'scg_cuenta':Ext.getCmp('sc_cuenta').getValue(),
		          		    					'numdoc':Ext.getCmp('agrdocgasto').getValue(),
		          		    					'descripcion':Ext.getCmp('catdesgasto').getValue(),
		          		    					'procede':Ext.getCmp('catprogasto').getValue(),
		          		    					'debhab':'H',
		          								'monto':Ext.getCmp('monto').getValue(),
		          								'deduccion':'00000'
			   								});
			   								gridDetallesContables.store.insert(0,detconunoInt);
			   							}
			   							else{
			   								if(validarExistenciaRegistroGrid(detcondosInt,gridDetallesContables,'scg_cuenta','scg_cuenta',false)){
		      									gridDetallesContables.store.insert(0,detcondosInt);
		      								}
		      								else{
		      									var existe = false;
		      									gridDetallesContables.store.each(function (reDetCon){
		          									if(reDetCon.get('scg_cuenta')==Ext.getCmp('sc_cuengas').getValue()){
		          										if(reDetCon.get('debhab')=='D'){
		          											existe = true;
		          											var montouno = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
		              										var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmongasto').getValue()));
		              										reDetCon.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
		              									}
		          									} 
		          								})
		          								if(!existe){
		          									gridDetallesContables.store.insert(0,detcondosInt);
		          								}
		      								}
			   							}
										Ext.getCmp('hidcodfuefin').setValue(Ext.getCmp('codfuefin').getValue());
										AcumularTotalesContables();
			   							AcumularTotalesIngGas(gridDetallesGastos,'totalpresupuesto');
			   							ventanaAgregarPresupuesto.close();
			    				   }
			    			   	 }
			    			   }]
		    		   }]
		    	   },
		    	   {
	    		   style:'position:absolute;left:350px;top:195px',
	    		   layout:"column",
	    		   border:false,
	    		   items: [{
		    			   layout:"form",
		    			   border:false,
		    			   items: [{
			    				   xtype:"button",
			    				   id:'btnaceptar',
			    				   iconCls:'menueliminar',
			    				   listeners: {
				    				   'click': function ()
				    				   {
				    				   		ventanaAgregarPresupuesto.close();
				    				   }
		    			   			}
			    			   }]
		    		   }]
		    	   }]
		       }]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarPresupuesto = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Comprobante de Gastos</H1>",
            width:885,
            height:535, //528
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarPresupuesto]
	
	});
	ventanaAgregarPresupuesto.show();
}
//FIN DEL FORMULARIO AGREGAR PRESUPUESTO//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarIngreso()
{
	//Creacion del formulario de agregar presupuesto
	var frmAgregarIngreso = new Ext.FormPanel({
			width: 770,
			height: 285,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items:[{
					xtype:"fieldset", 
					title:'',
					style: 'position:absolute;left:15px;top:15px',
					border:true,
					width: 720,
					height: 210,
					cls:'fondo',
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
											name:'docingre',
											id:'agrdocingre',										
											width: 150,
											readOnly:true,
											value:Ext.getCmp('numdoc').getValue(),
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
									fieldLabel:'Descripci&#243;n',
									name:'desingre',
									id:'catdesingre',										
									width: 150,
									readOnly:true,
									value:Ext.getCmp('conmov').getValue()
								}]
					}]
					},
					{
					style:'position:absolute;left:15px;top:75px',
					layout:"column",
					defaults:{border: false},
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Procedencia',
									name:'proingre',
									id:'catproingre',										
									width: 150,
									readOnly:true,
									value:'SCBMOV'
								}]
						}]
					},
					{
					style:'position:absolute;left:15px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Cuenta',
									name:'ctaingre',
									id:'ctaingre',
									width:150,
									autoCreate:{tag: 'input', type: 'text', size: '25', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
						}]
					},
					{
					style:'position:absolute;left:280px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									xtype:"button",
									id:'btnBuscarCP',
									iconCls:'menubuscar',
									handler:CatalogoCtaIngreso
								}]
						}]
					},									
					{
					style:'position:absolute;left:15px;top:135px',
					layout:"column",
					defaults:{border: false},
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Operaci&#243;n',
									name:'opeingre',
									id:'catopeingre',		//ID INCORRECTO									
									width: 150,
									readOnly:true,  
									value:Ext.getCmp('codafect').getValue(),
								}]
							}]
					},
					{
					xtype: 'hidden',
					id: 'sc_cuening',
					binding:true,
					defaultvalue:''
					},
					{
					xtype: 'hidden',
					id: 'estdeting',
					binding:true,
					defaultvalue:''
					},
					{
					style:'position:absolute;left:15px;top:165px',
					layout:"column",
					defaults:{border: false},
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Monto',
									name:'moningre',
									id:'catmoningre',		//ID INCORRECTO									
									width: 150,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
									listeners:{
										'blur':function(objeto)
										{
											var numero = objeto.getValue();
											valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
											objeto.setValue(valor);
										  
										},
										'focus':function(objeto)
										{
											var numero = formatoNumericoEdicion(objeto.getValue());
											objeto.setValue(numero);
										}
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:165px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									xtype:"button",
									id:'btnaceptar',
									iconCls:'bmenuaceptar',
									handler: function(){
										if(Ext.getCmp('ctaingre').getValue()=='' || Ext.getCmp('catmoningre').getValue()=='')  
										{
											Ext.Msg.show({
												title:'Mensaje',
												msg:'Debe completar todos los datos',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}else{
											if (Ext.getCmp('estpreing').getValue()==1)
											{
		//										$estcla     = trim($_POST["hidtipestpro"]);
												codestpro1 = Ext.getCmp('loncodestpro1').getValue();
												codestpro2 = Ext.getCmp('loncodestpro2').getValue();
												codestpro3 = Ext.getCmp('loncodestpro3').getValue();
												if(Ext.getCmp('estmodest').getValue()==2)
												{
													codestpro4 = Ext.getCmp('loncodestpro4').getValue();
													codestpro5 = Ext.getCmp('loncodestpro5').getValue();
												}
												else
												{
													codestpro4 = codestpro5 = 0;
												}
											}
											else
											{
												estcla = '-';
											  	codestpro1 = codestpro2 = codestpro3 = codestpro4 = codestpro5 = '-------------------------';
											}
											var reDetIng = Ext.data.Record.create([
		      							     {name: 'sc_cuenta'}, 
		      							     {name: 'spi_cuenta'},
		      							     {name: 'denominacion'},
		      							     {name: 'procede'},
		      							     {name: 'operacion'},
											 {name: 'documento'},
		      							     {name: 'monto'},
		      							     {name: 'estatus'}
		      							     ]);
											var detingInt = new reDetIng({
				  		    					'sc_cuenta':Ext.getCmp('sc_cuening').getValue(),
				  		    					'spi_cuenta':Ext.getCmp('ctaingre').getValue(),
												'documento':Ext.getCmp('agrdocingre').getValue(),
				  		    					'denominacion':Ext.getCmp('catdesingre').getValue(),
				  		    					'procede':Ext.getCmp('catproingre').getValue(),
				  		    					'operacion':Ext.getCmp('catopeingre').getValue(),
				  								'monto':Ext.getCmp('catmoningre').getValue(),
				  								'status':Ext.getCmp('estdeting').getValue(),
				  								'codestpro1':codestpro1,
				  								'codestpro2':codestpro2,
				  								'codestpro3':codestpro3,
				  								'codestpro4':codestpro4,
				  								'codestpro5':codestpro5,
				  								'estcla':estcla,
											});
											if(gridDetallesIngresos.getStore().getCount()==0){
												gridDetallesIngresos.store.insert(0,detingInt);
											}
											else{
												if(validarExistenciaRegistroGrid(detingInt,gridDetallesIngresos,'spi_cuenta','spi_cuenta',false)){
													gridDetallesIngresos.store.insert(0,detingInt);
												}
												else{
				      								gridDetallesIngresos.store.each(function (reDetIng){
				      									if(reDetIng.get('spi_cuenta')==Ext.getCmp('ctaingre').getValue()){
				      										var montouno = parseFloat(ue_formato_operaciones(reDetIng.get('monto')));
				      										var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmoningre').getValue()));
				      										reDetIng.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
				      									} 
				      								})
				      							}
											}
				      						var reDetCon = Ext.data.Record.create([
			                                       {name: 'scg_cuenta'}, 
			                                       {name: 'numdoc'},
			                                       {name: 'descripcion'},
			                                       {name: 'procede'},
			                                       {name: 'debhab'},
			                                       {name: 'monto'},
			                                       {name: 'deduccion'},
			                                       {name: 'estatus'}
			                                ]);
				      						if (Ext.getCmp('codafect').getValue()!='COB')
				      						{
				      							var detcondosInt = new reDetCon({
												'scg_cuenta':Ext.getCmp('sc_cuening').getValue(),
												'numdoc':Ext.getCmp('agrdocingre').getValue(),
												'descripcion':Ext.getCmp('catdesingre').getValue(),
												'procede':Ext.getCmp('catproingre').getValue(),
												'debhab':'H',
												'monto':Ext.getCmp('catmoningre').getValue(),
												'deduccion':'00000'
				      							});
				      						}
				      						else
											{
											 	var detcondosInt = Array(); 
											}
											if(gridDetallesContables.getStore().getCount()==0){
				      							gridDetallesContables.store.insert(0,detcondosInt);
				      							var detconunoInt = new reDetCon({
				      								'scg_cuenta':Ext.getCmp('sc_cuenta').getValue(),
				      								'numdoc':Ext.getCmp('agrdocingre').getValue(),
				      								'descripcion':Ext.getCmp('catdesingre').getValue(),
				      								'procede':Ext.getCmp('catproingre').getValue(),
				      								'debhab':'D',
				      								'monto':Ext.getCmp('monto').getValue(),
				      								'deduccion':'00000'
				      							});
				      							gridDetallesContables.store.insert(0,detconunoInt);
				      						}
											else{
				      							if(validarExistenciaRegistroGrid(detcondosInt,gridDetallesContables,'scg_cuenta','scg_cuenta',false)){
				      								gridDetallesContables.store.insert(0,detcondosInt);
				      							}
				      							else{
				      								var existe = false;
				      								gridDetallesContables.store.each(function (reDetCon){
				      									if(reDetCon.get('scg_cuenta')==Ext.getCmp('sc_cuengas').getValue()){
				      										if(reDetCon.get('debhab')=='D'){
				      											existe = true;
				      											var montouno = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
				      											var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmongasto').getValue()));
				      											reDetCon.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
				      										}
				      									} 
				      								})
				      								if(!existe){
				      									gridDetallesContables.store.insert(0,detcondosInt);
				      								}
				      							}
											}
				      						AcumularTotalesContables();
				      						AcumularTotalesIngGas(gridDetallesIngresos,'totalingreso');
				      						ventanaAgregarIngreso.close();
											}
									}
								}]
						}]
					},
					{
					style:'position:absolute;left:315px;top:165px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									xtype:"button",
									id:'btnaceptar',
									iconCls:'menueliminar',
									listeners: {
									'click': function ()
									{
										ventanaAgregarIngreso.close();
									}
								}
							}]
						}]
					}]
				}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarIngreso = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Comprobante de Ingresos</H1>",
            width:784,
            height:300,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarIngreso]
	
	});
	ventanaAgregarIngreso.show();
}
//FIN DEL FORMULARIO AGREGAR INGRESO//
//----------------------------------------------------------------------------------------------------------------------------------
function AcumularTotalesContables(){
	var monto = 0;
	var montodebe = 0;
	var montohaber = 0;
	gridDetallesContables.store.each(function (reDetCon){
		if(reDetCon.get('debhab')=='D'){
			var monto = reDetCon.get('monto');
			monto = parseFloat(ue_formato_operaciones(monto));
			montodebe += monto; //nctotaldeb
		}
		else{
			var monto = reDetCon.get('monto');
			monto = parseFloat(ue_formato_operaciones(monto));
			montohaber += monto; //nctotalhab
		}
		monto = 0;
    });
	var diferencia = montohaber-montodebe;  //ncdif
	Ext.getCmp('nctotaldeb').setValue(formatoNumericoMostrar(montodebe,2,'.',',','','','-',''));
	Ext.getCmp('nctotalhab').setValue(formatoNumericoMostrar(montohaber,2,'.',',','','','-',''));
	Ext.getCmp('ncdif').setValue(formatoNumericoMostrar(diferencia,2,'.',',','','','-',''));
}
//----------------------------------------------------------------------------------------------------------------------------------
function AcumularTotalesIngGas(grid,campo){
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
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarContable()
{
	//creando store para la operacion
	var operacontable = 	[
                    	['Debe','D'],
						['Haber','H']
                  		]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stoperacontable = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : operacontable
	});
	//fin creando store para el combo operacion

	//creando objeto combo operacion
	var cmboperacontable = new Ext.form.ComboBox({
		store : stoperacontable,
		fieldLabel : 'Operaci&#243;n',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codopecont', // falta colocar el campo id correctamente
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario de agregar presupuesto
	var frmAgregarContable = new Ext.FormPanel({
		width: 770,
		height: 290,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items:[{
				xtype:"fieldset", 
				title:'',
				style: 'position:absolute;left:15px;top:15px',
				border:true,
				cls: 'fondo',
				width: 720,
				height: 240,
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
										name:'docingre',
										id:'agrdocingre',		//ID INCORRECTO									
										width: 150,
										readOnly:true,
										value:Ext.getCmp('numdoc').getValue(),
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
										fieldLabel:'Descripci&#243;n',
										name:'desingre',
										id:'catdesingre',		//ID INCORRECTO									
										width: 350,
										value:Ext.getCmp('conmov').getValue(),
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:75px',
						layout:"column",
						defaults:{border: false},
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Procedencia',
										name:'proingre',
										id:'catproingre',		//ID INCORRECTO									
										width: 150,
										readOnly:true,
										value:'SCBMOV'
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:105px',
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
										name:'ctaingre',
										id:'ctaingre',
										readOnly:true,
										width:150,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
						},
						{
						style:'position:absolute;left:280px;top:105px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										id:'btnBuscarCP',
										iconCls:'menubuscar',
										handler:CatalogoCtaContable
									}]
						}]
						},
						{
							xtype: 'hidden',
							id: 'estdetcon',
							binding:true,
							defaultvalue:'-'
						},
						{
						style:'position:absolute;left:15px;top:135px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmboperacontable]
							}]
						},
						{
						style:'position:absolute;left:15px;top:165px',
						layout:"column",
						defaults:{border: false},
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Monto',
										name:'moningre',
										id:'catmoningre',		//ID INCORRECTO									
										width: 150,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											  
											},
											'focus':function(objeto)
											{
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
										}
									}]
							}]
						},
						{
						style:'position:absolute;left:280px;top:165px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										id:'btnaceptar',
										iconCls:'bmenuaceptar',
										handler: function(){
										if(Ext.getCmp('ctaingre').getValue()=='' || Ext.getCmp('codopecont').getValue()=='')  
										{
											Ext.Msg.show({
												title:'Mensaje',
												msg:'Debe completar todos los datos',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}
										else{
											if(Ext.getCmp('catmoningre').getValue()!='')
											{
												//var valor = 'H';
												if(Ext.getCmp('codope').getValue()=='NC' || Ext.getCmp('codope').getValue()=='DP')
												{
													valor = 'D';
												}
												if(Ext.getCmp('codope').getValue()=='ND' || Ext.getCmp('codope').getValue()=='CH' || Ext.getCmp('codope').getValue()=='RE')
												{
													valor = 'H';
												}
												var reDetCon = Ext.data.Record.create([
				      							     {name: 'scg_cuenta'}, 
				      							     {name: 'numdoc'},
				      							     {name: 'descripcion'},
				      							     {name: 'procede'},
				      							     {name: 'debhab'},
				      							     {name: 'monto'},
				      							     {name: 'deduccion'},
				      							     {name: 'estatus'}
				      							]);
				      							if(Ext.getCmp('codopecont').getValue()!=''){
				      								valor = Ext.getCmp('codopecont').getValue();
				      							}
				      							if(gridDetallesContables.getStore().getCount()==0)
												{
				      								var detconunoInt = new reDetCon({
				          		    					'scg_cuenta':Ext.getCmp('ctaingre').getValue(),
				          		    					'numdoc':Ext.getCmp('agrdocingre').getValue(),
				          		    					'descripcion':Ext.getCmp('catdesingre').getValue(),
				          		    					'procede':Ext.getCmp('catproingre').getValue(),
				          		    					'debhab':valor,
				          								'monto':Ext.getCmp('catmoningre').getValue(),
				          								'deduccion':'00000',
				          								'status':Ext.getCmp('estdetcon').getValue()
				          		    				});
				          							gridDetallesContables.store.insert(0,detconunoInt);
				          							if(Ext.getCmp('codope').getValue()=='NC' || Ext.getCmp('codope').getValue()=='DP')
													{
														var detcondosInt = new reDetCon({
															'scg_cuenta':Ext.getCmp('sc_cuenta').getValue(),
															'numdoc':Ext.getCmp('agrdocingre').getValue(),
															'descripcion':Ext.getCmp('catdesingre').getValue(),
															'procede':Ext.getCmp('catproingre').getValue(),
															'debhab':'D',
															'monto':Ext.getCmp('monto').getValue(),
															'deduccion':'00000',
															'status':Ext.getCmp('status').getValue()
														});
													}
													if(Ext.getCmp('codope').getValue()=='ND' || Ext.getCmp('codope').getValue()=='CH' || Ext.getCmp('codope').getValue()=='RE')
													{
														var detcondosInt = new reDetCon({
															'scg_cuenta':Ext.getCmp('sc_cuenta').getValue(),
															'numdoc':Ext.getCmp('agrdocingre').getValue(),
															'descripcion':Ext.getCmp('catdesingre').getValue(),
															'procede':Ext.getCmp('catproingre').getValue(),
															'debhab':'H',
															'monto':Ext.getCmp('monto').getValue(),
															'deduccion':'00000',
															'status':Ext.getCmp('status').getValue()
														});
													}
													gridDetallesContables.store.insert(0,detcondosInt);
				      							}
				      							else
												{
				      								var detconInt = new reDetCon({
															'scg_cuenta':Ext.getCmp('ctaingre').getValue(),
					          		    					'numdoc':Ext.getCmp('agrdocingre').getValue(),
					          		    					'descripcion':Ext.getCmp('catdesingre').getValue(),
					          		    					'procede':Ext.getCmp('catproingre').getValue(),
					          		    					'debhab':valor,
					          								'monto':Ext.getCmp('catmoningre').getValue(),
					          								'deduccion':'00000',
					          								'status':Ext.getCmp('estdetcon').getValue()
					          		    			});
				      								if(validarExistenciaRegistroGrid(detconInt,gridDetallesContables,'scg_cuenta','scg_cuenta',false)){
				      									gridDetallesContables.store.insert(0,detconInt);
				      								}
				      								else
													{
				      									var existe = false;
				      									gridDetallesContables.store.each(function (reDetCon){
				          									if(reDetCon.get('scg_cuenta')==Ext.getCmp('ctaingre').getValue()){
				          										if(reDetCon.get('debhab')==valor){
				          											existe = true;
				          											var montouno = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
				              										var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmoningre').getValue()));
				              										reDetCon.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
				              									}
				          									} 
				          								})
				          								if(!existe){
				          									gridDetallesContables.store.insert(0,detconInt);
				          								}
				      								}
				      							}
				      							AcumularTotalesContables();
				      							ventanaAgregarContable.close();
											}
											else{
												alert("SE DEBE INGRESAR EL MONTO");
											}
										}
									}
								}]
							}]
						},
						{
						style:'position:absolute;left:315px;top:165px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										id:'btneliminar',
										iconCls:'menueliminar',
										listeners: {
											'click': function ()
											{
												ventanaAgregarContable.close();
											}
										}
									}]
						}]
						},
						{				
						style:'position:absolute;left:15px;top:195px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Fecha',
										name:'fechaactual',
										id:'fechaactual',			
										value: Ext.getCmp('fecmov').getValue().format('d-m-Y'),
										width:150,
										autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
							}]
						}]
				}]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarContable = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Movimientos Contables</H1>",
            width:784,
            height:320,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarContable]
	
	});
	ventanaAgregarContable.show();
}
//FIN DEL FORMULARIO AGREGAR CONTABLE//
//----------------------------------------------------------------------------------------------------------------------------------
function irCancelar(){
	irNuevo();
}

function irNuevo(){
	limpiarFormulario(frmMovimientoBanco);
	limpiarFormulario(frmTotalIngreso);
	limpiarFormulario(frmTotalContable);
	limpiarFormulario(frmTotalPresupuesto);
	gridDetallesContables.store.removeAll();
	gridDetallesContables.hide();
	gridDetallesIngresos.store.removeAll();
	gridDetallesIngresos.hide();
	gridDetallesGastos.store.removeAll();
	gridDetallesGastos.hide();
	frmTotalIngreso.hide();
	frmTotalPresupuesto.hide();
	frmTotalContable.hide();
	Ext.getCmp('estmovint').enable();
	Ext.getCmp('estmovcob').enable();
	Ext.getCmp('blNCo').enable();
	Ext.getCmp('blAMo').enable();
	Ext.getCmp('tranoreglib').enable();
	Ext.getCmp('codtipfon').enable();
	Ext.getCmp('codafect').enable();
	Ext.getCmp('numordpagmin').enable();
	Ext.getCmp('btnBuscarOP').enable();
	busco = false;
	Actualizar = false;
	verificarEstatus();
	buscarReporteChCfg();
	buscarReporteChAnuCfg();
	buscarReporteCarOrdCfg();
	buscarReporteMovBcoCfg();
}

function irBuscar(){
	
	var operacion = [ 
		['Nota Débito','ND'], 
		['Nota Crédito','NC'],
		['Depósito','DP'],
		['Retiro','RE'],
		['Cheque','CH']
	];// arreglo que contiene los Documentos que se pueden controlar
		
	var stoperacion = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : operacion
	});
		
	var cmbtipope = new Ext.form.ComboBox({
		store:stoperacion,
		fieldLabel:'Operaci&#243;n',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'codoperacion',
		width:170,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		mode:'local',
	});
	
	var estatus = [ 
 		['Ninguno','-'], 
 		['No Contabilizado','N'],
 		['Contabilizado','C'],
 		['No Contabilizable','L'],
 		['Anulado','A'],
 		['Original','O']
 	];// arreglo que contiene los Documentos que se pueden controlar
 		
 	var stestatus = new Ext.data.SimpleStore({
 		fields : [ 'etiqueta' , 'valor' ],
 		data : estatus
 	});
 		
 	var cmbestatus = new Ext.form.ComboBox({
 		store:stestatus,
 		fieldLabel:'Estatus',
 		labelSeparator:'',
 		editable:false,
 		emptyText:'--- Seleccione ---',
 		displayField:'etiqueta',
 		valueField:'valor',
 		id:'estatus',
 		width:150,
 		typeAhead:true,
 		triggerAction:'all',
 		forceselection:true,
 		mode:'local',
 	});

	//Creando Simpledatastore y columnmodel para el tipo 
    var arregloDestino = [
         ['-','-- Seleccione --'],
         ['P','PROVEEDOR'],
         ['B','BENEFICIARIO']
    ];// Arreglo que contiene los Documentos que se pueden controlar

	var dsDestino = new Ext.data.SimpleStore({
	   fields: ['codigo', 'denominacion'],
	   data : arregloDestino // Se asocian los documentos disponibles
	});
	
	//Creando datastore y columnmodel para el catalogo de orden de compra
	var reVentana = Ext.data.Record.create([
	          {name: 'numdoc'}, 
	          {name: 'codope'},
	          {name: 'fecmov'},
	          {name: 'conmov'},
	          {name: 'monto'},
	          {name: 'monobjret'},
	          {name: 'monret'},
	          {name: 'procede'},
	          {name: 'chevau'},
	          {name: 'cod_pro'},
	          {name: 'ced_bene'},
	          {name: 'sc_cuenta'},
	          {name: 'nomproben'},
	          {name: 'codban'},
	          {name: 'nomban'},
	          {name: 'ctaban'},
	          {name: 'dencta'},
	          {name: 'estmov'},
	          {name: 'tipo_destino'},
	          {name: 'numordpagmin'},
	          {name: 'codconmov'},
	          {name: 'conanu'},
	          {name: 'codtipfon'},
	          {name: 'dentipfon'},
	          {name: 'codfuefin'},
	          {name: 'numcarord'},
	          {name: 'estmodordpag'}
	]);
		                                        	
	var dsVentana =  new Ext.data.Store({
	         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
		                                						
	var cmVentana = new Ext.grid.ColumnModel([ 
		     {header: "<H1 align='center'>Documento</H1>", width: 50, sortable: true, dataIndex: 'numdoc'},
		     {header: "<H1 align='center'>Operaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'codope', renderer: mostrarOperacion},
		     {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecmov'},
		     {header: "<H1 align='center'>Concepto</H1>", width: 40, sortable: true, dataIndex: 'conmov'},
		     {header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, dataIndex: 'monto'},
		     {header: "<H1 align='center'>Monto <br> Obj.Ret.</H1>", width: 40, sortable: true, dataIndex: 'monobjret'},
		     {header: "<H1 align='center'>Monto <br> Ret.</H1>", width: 30, sortable: true, dataIndex: 'monret'},
		     {header: "<H1 align='center'>Procede</H1>", width: 40, sortable: true, dataIndex: 'procede'},
		     {header: "<H1 align='center'>Voucher</H1>", width: 40, sortable: true, dataIndex: 'chevau'},
		     {header: "<H1 align='center'>Prov./Benef.</H1>", width: 60, sortable: true, dataIndex: 'nomproben'},
		     {header: "<H1 align='center'>Banco</H1>", width: 30, sortable: true, dataIndex: 'nomban'},
		     {header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true, dataIndex: 'ctaban'},
		     {header: "<H1 align='center'>Denominacion <br> Cuenta</H1>", width: 60, sortable: true, dataIndex: 'dencta'},
		     {header: "<H1 align='center'>Estatus</H1>", width: 30, sortable: true, dataIndex: 'estmov', renderer: mostrarEstatus},
//		     {header: "<H1 align='center'>Carta <br> Orden</H1>", width: 30, sortable: true, dataIndex: 'montot'}
	]);
		 
	//Creando grid para el catalogo de orden de compra
	var gridVentanaCatalogo = new Ext.grid.GridPanel({
		width:900,
		height:250,
		frame:true,
		style: 'position:absolute;left:15px;top:180px',
		autoScroll:true,
		border:true,
		ds: dsVentana,
		cm: cmVentana,
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	gridVentanaCatalogo.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
		    	var registro = gridVentanaCatalogo.getStore().getAt(numFila);
		    	busco = true;
		    	if(registro!=undefined){
		    		setDataFrom(frmMovimientoBanco,registro);
					if(registro.get('cod_pro')!='----------'){
		    			Ext.getCmp('codigoproben').setValue(registro.get('cod_pro'));
		    		}
		    		else{
		    			Ext.getCmp('codigoproben').setValue(registro.get('cod_bene'));
		    		}
					if(registro.get('chevau')!=""){
		    			Ext.getCmp('chevau').setValue(registro.get('chevau'));
		    		}
		    		if(registro.get('estmov')=='L'){
		    			Ext.getCmp('blNCo').enable();
		    			Ext.getCmp('blNCo').setValue(true);
						Ext.getCmp('blAMo').setValue(false);
		    		}
		    		cargarDetalle(registro);
		    		buscarSaldo();
		    		Actualizar = true;
					gridVentanaCatalogo.destroy();
					busco = false;
					llenarComboConcepto(registro.get('codconmov'));
					ventanaEstructura.destroy();
		    	}
		    	else{
		    		Ext.MessageBox.show({
						title:'Mensaje',
						msg:'Debe seleccionar al menos un registro a procesar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
		    	}
		    }
		}
	});
		
	var	formVentanaCatalogo = new Ext.FormPanel({
		width: 940,
		height: 480,
		style: 'position:absolute;left:5px;top:10px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Movimiento',
				style: 'position:absolute;left:15px;top:10px',
				border:true,
				cls: 'fondo',
				width: 900,
				height: 155,
				items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Documento',
										id: 'numerodoc',									
										width: 170,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15'},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('numdoc',textvalor,true);
											if(String(textvalor) !== String(this.startValue)){
												this.fireEvent('change', this, textvalor, this.startValue);
											} 
										}, 
										initEvents: function(){
											AgregarKeyPress(this);
										}
									}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:50px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype:"combo",
										labelSeparator :'',
										store: dsDestino,			      
										displayField:'denominacion',
										valueField:'codigo',
										id:"tipoproben",
										typeAhead: true,
										mode: 'local',
										triggerAction: 'all',
										selectOnFocus:true,
										fieldLabel:'Tipo',
										listWidth:110,
										editable:false,
										width:110,
										listeners:{'select':destinoSeleccionado}
									}]
								}]
						},
						{
							xtype: 'hidden',
							id: 'cat_cod_pro',
							binding:true,
							defaultvalue:'----------'
						},
						{
							xtype: 'hidden',
							id: 'cat_ced_bene',
							binding:true,
							defaultvalue:'----------'
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:230px;top:50px', //290
						items: [{
								layout: "form",
								border: false,
								labelWidth:5,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: '',
										id: 'nombre',
										width: 340,
										disabled:true,
										formatonumerico:false,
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
								labelWidth:100,
								items: [cmbtipope]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:620px;top:80px',
						items: [{
								layout: "form",
								border: false,
								labelWidth:80,
								items: [cmbestatus]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:620px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype:"datefield",
										labelSeparator :'',
										fieldLabel:"Fecha Desde",
										id: 'fecdes',
										allowBlank:true,
										value: new Date().format('01/m/Y'),
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('fecmov',textvalor,true);
											if(String(textvalor) !== String(this.startValue)){
												this.fireEvent('change', this, textvalor, this.startValue);
											} 
										}, 
										initEvents: function(){
											AgregarKeyPress(this);
										}  
									}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:620px;top:50px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype:"datefield",
										fieldLabel:"Hasta",
										labelSeparator :'',
										id: 'fechas',
										allowBlank:true,
										value: new Date().format('d/m/Y'),
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('fecmov',textvalor,true);
											if(String(textvalor) !== String(this.startValue)){
												this.fireEvent('change', this, textvalor, this.startValue);
											} 
										}, 
										initEvents: function(){
											AgregarKeyPress(this);
										}
									}]
							}]
						},
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:720px;top:110px', 
						border:false,
						items:[{
								layout:"form",
								border:false,
								items:[{
										xtype: 'button',
										fieldLabel: '',
										id: 'btagregar',
										text: 'Buscar',
										iconCls: 'menubuscar',
										handler: function(){
											if(Ext.getCmp('fecdes').getValue()>Ext.getCmp('fechas').getValue()){
							    				Ext.MessageBox.show({
								 					title:'Advertencia',
								 					msg:'El rango de fechas no es valido!!!',
								 					buttons: Ext.Msg.OK,
								 					icon: Ext.MessageBox.WARNING
								 				});
							    			}
											else{
												if(Ext.getCmp('tipoproben').getValue()=='P'){
													var valor = Ext.getCmp('cod_pro').getValue();
												}
												else{
													var valor = Ext.getCmp('ced_bene').getValue();
												}
												obtenerMensaje('procesar','','Buscando Datos');
							   					
						   						//Buscar ordenes de compra
								   				var JSONObject = {
								   					'operacion'     : 'buscar_movbco',
								   					'documento'     : Ext.getCmp('numerodoc').getValue(),
								   					'fecdesde'      : Ext.getCmp('fecdes').getValue(),
								   					'fechasta'      : Ext.getCmp('fechas').getValue(),
								   					'codope'        : Ext.getCmp('codoperacion').getValue(),
								   					'tipo'          : Ext.getCmp('tipoproben').getValue(),
								   					'proven'        : valor,
								   					'estmov'        : Ext.getCmp('estatus').getValue()
								   				}
								   				
								   				var ObjSon = JSON.stringify(JSONObject);
								   				var parametros = 'ObjSon='+ObjSon; 
								   				Ext.Ajax.request({
								   					url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
								   					params : parametros,
								   					method: 'POST',
								   					success: function ( resultado, request){
								   						Ext.Msg.hide();
								   						var datos = resultado.responseText;
								   						var objOrdCom = eval('(' + datos + ')');
								   						if(objOrdCom!=''){
								   							if(objOrdCom!='0'){
								   								if(objOrdCom.raiz == null || objOrdCom.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
																	gridVentanaCatalogo.store.removeAll();
																}
																else{
								   									gridVentanaCatalogo.store.loadData(objOrdCom);
																}
								   							}
								   							else{
								   								Ext.MessageBox.show({
													 				title:'Advertencia',
													 				msg:'',
													 				buttons: Ext.Msg.OK,
													 				icon: Ext.MessageBox.WARNING
													 			});
								   							}
								   						}
								   					}	
								   				});
											}
										}
									}]
							}]
						}]
				},gridVentanaCatalogo,
				{
				layout:"column",
				style:'position:absolute;left:700px;top:430px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function()
							{
								var registro = gridVentanaCatalogo.getSelectionModel().getSelected();	 
					    		busco = true;
					    		if(registro!= undefined){
					    			setDataFrom(frmMovimientoBanco,registro);
					    			if(registro.get('cod_pro')!='----------'){
					    				Ext.getCmp('codigoproben').setValue(registro.get('cod_pro'));
					    			}
					    			else{
					    				Ext.getCmp('codigoproben').setValue(registro.get('cod_bene'));
					    			}
									if(registro.get('estmov')=='L')
									{
										Ext.getCmp('blNCo').enable();
										Ext.getCmp('blNCo').setValue(true);
										Ext.getCmp('blAMo').setValue(false);
									}
					    			cargarDetalle(registro);
					    			buscarSaldo();
					    			Actualizar = true;
					    			gridVentanaCatalogo.destroy();
					    			busco = false;
									llenarComboConcepto(registro.get('codconmov'));
					    			ventanaEstructura.destroy();
					    		}
					    		else{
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
							text: 'Salir',
							handler: function()
							{
								ventanaEstructura.destroy();
							}
						}]
					}]
				}]
	});
    var ventanaEstructura = new Ext.Window({
    	width:950, 
        height:520,
        closable:false,
    	border:false,
    	modal: true,
    	frame:true,
    	title:"<H1 align='center'>Cat&#225;logo de Movimientos Bancarios</H1>",
    	items:[formVentanaCatalogo], 	
    });
    ventanaEstructura.show();
    
    function cargarDetalle(registro){
    	llenarComboAceptacion('');
    	if(registro.get('codope')=='NC')
		{	
			Ext.getCmp('numordpagmin').reset();
			Ext.getCmp('numordpagmin').enable();
			Ext.getCmp('btnBuscarOP').disable();
			Ext.getCmp('codtipfon').reset();
			Ext.getCmp('codtipfon').enable();
			Ext.getCmp('btnBuscarTF').enable();
			Ext.getCmp('codafect').reset();
			Ext.getCmp('codafect').enable();
			Ext.getCmp('chevau').reset();
			Ext.getCmp('chevau').disable();
			Ext.getCmp('estmovint').enable();
			Ext.getCmp('estmovcob').enable();
			Ext.getCmp('blNCo').enable();
			Ext.getCmp('blAMo').enable();
			Ext.getCmp('tranoreglib').enable();
		}
		else if(registro.get('codope')=='ND')
		{
			Ext.getCmp('numordpagmin').reset();
			Ext.getCmp('numordpagmin').disable();
			Ext.getCmp('btnBuscarOP').enable();
			Ext.getCmp('codtipfon').reset();
			Ext.getCmp('codtipfon').disable();
			Ext.getCmp('btnBuscarTF').disable();
			Ext.getCmp('codafect').reset();
			Ext.getCmp('codafect').enable();
			Ext.getCmp('chevau').reset();
			Ext.getCmp('chevau').disable();
			Ext.getCmp('estmovint').disable();
			Ext.getCmp('estmovcob').disable();
			Ext.getCmp('blNCo').enable();
			Ext.getCmp('blAMo').enable();
			Ext.getCmp('tranoreglib').enable();
			frmTotalIngreso.hide();
			frmTotalPresupuesto.show();
		}
		else if(registro.get('codope')=='DP')
		{	
			Ext.getCmp('numordpagmin').reset();
			Ext.getCmp('numordpagmin').enable();
			Ext.getCmp('btnBuscarOP').disable();
			Ext.getCmp('codtipfon').reset();
			Ext.getCmp('codtipfon').enable();
			Ext.getCmp('btnBuscarTF').enable();
			Ext.getCmp('codafect').reset();
			Ext.getCmp('codafect').enable();
			Ext.getCmp('chevau').reset();
			Ext.getCmp('chevau').disable();
			Ext.getCmp('estmovint').disable();
			Ext.getCmp('estmovcob').disable();
			Ext.getCmp('blNCo').enable();
			Ext.getCmp('blAMo').enable();
			Ext.getCmp('tranoreglib').enable();
			frmTotalIngreso.show();
			frmTotalPresupuesto.hide();
		}
		else if(registro.get('codope')=='RE')
		{
			Ext.getCmp('numordpagmin').reset();
			Ext.getCmp('numordpagmin').disable();
			Ext.getCmp('btnBuscarOP').disable();
			Ext.getCmp('codtipfon').reset();
			Ext.getCmp('codtipfon').disable();
			Ext.getCmp('btnBuscarTF').disable();
			Ext.getCmp('codafect').reset();
			Ext.getCmp('codafect').disable();
			Ext.getCmp('chevau').reset();
			Ext.getCmp('chevau').disable();
			Ext.getCmp('estmovint').disable();
			Ext.getCmp('estmovcob').disable();
			Ext.getCmp('blNCo').enable();
			Ext.getCmp('blAMo').enable();
			Ext.getCmp('tranoreglib').disable();
			frmTotalIngreso.hide();
			frmTotalPresupuesto.show();
		}
		else if(registro.get('codope')=='CH')
		{
			//llamarVoucher();
			Ext.getCmp('numordpagmin').reset();
			Ext.getCmp('numordpagmin').disable();
			Ext.getCmp('btnBuscarOP').enable();
			Ext.getCmp('codtipfon').reset();
			Ext.getCmp('codtipfon').disable();
			Ext.getCmp('btnBuscarTF').disable();
			Ext.getCmp('codafect').reset();
			Ext.getCmp('codafect').enable();
			//Ext.getCmp('chevau').reset();
			Ext.getCmp('chevau').enable();
			chevau=Ext.getCmp('chevau').getValue().substring(17,25);
			Ext.getCmp('chevau').setValue(chevau);
			Ext.getCmp('estmovint').disable(); //blInt
			Ext.getCmp('estmovcob').disable(); //blCob
			Ext.getCmp('blNCo').enable();
			Ext.getCmp('blAMo').enable();
			Ext.getCmp('tranoreglib').disable(); //blTNR
			frmTotalIngreso.hide();
			frmTotalPresupuesto.show();
		}
    	var reDetSpi = Ext.data.Record.create([
			{name: 'spi_cuenta'},
			{name: 'desmov'},
			{name: 'sc_cuenta'},
			{name: 'documento'},
			{name: 'operacion'},
			{name: 'monto'},
			{name: 'procede_doc'}
  		]);
  		var reDetSpg = Ext.data.Record.create([
  		    {name: 'sc_cuenta'}, 
			{name: 'spg_cuenta'},
			{name: 'desmov'},
			{name: 'codestpro'},
			{name: 'procede_doc'},
			{name: 'operacion'},
			{name: 'documento'},
			{name: 'monto'},
			{name: 'estructura'}
  	    ]);
  		var reDetScg = Ext.data.Record.create([
	        {name: 'scg_cuenta'}, 
	        {name: 'documento'},
			{name: 'desmov'},
			{name: 'procede_doc'},
			{name: 'debhab'},
			{name: 'monto'},
			{name: 'codded'}
  		]);  //
    	if(registro.get('codope')=='NC' || registro.get('codope')=='DP'){
    		obtenerMensaje('procesar','','Buscando Datos');
    		var JSONObject = {
    			'operacion' : 'cargar_detspi',
    			'numdoc'    : registro.get('numdoc'),
    			'codban'    : registro.get('codban'),
    			'ctaban'    : registro.get('ctaban'),
    			'codope'    : registro.get('codope'),
    			'codban'    : registro.get('codban'),
    			'estmov'    : registro.get('estmov'),
    		}			
    		var ObjSon = JSON.stringify(JSONObject);
    		var parametros = 'ObjSon='+ObjSon; 
    		Ext.Ajax.request({
    			url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
    			params : parametros,
    			method: 'POST',
    			success: function ( resultado, request){
    				Ext.Msg.hide();
    			  	var resultado = resultado.responseText;
    			  	var objDatos = eval('(' + resultado + ')');
    			  	var datos = objDatos.raiz;
    			  	if (objDatos != ""){
    			  		gridDetallesGastos.hide();
    			  		frmTotalPresupuesto.hide();
						gridDetallesIngresos.store.removeAll();
						frmMovimientoBanco.add(gridDetallesIngresos);
						frmMovimientoBanco.add(frmTotalIngreso);
						gridDetallesIngresos.show();
						frmTotalIngreso.show();
    			  		frmMovimientoBanco.doLayout(); 
    					for(var k=0; k<datos.length; k++){
    						var detspiInt = new reDetSpi({
    								'spi_cuenta'  :datos[k].spi_cuenta,
    								'denominacion':datos[k].desmov,
    								'documento'   :datos[k].documento,
    								'operacion'   :datos[k].operacion,
    								'monto'       :datos[k].monto,
    								'procede'     :datos[k].procede_doc,
    								'codestpro1'  :datos[k].codestpro1,
    								'codestpro2'  :datos[k].codestpro2,
    								'codestpro3'  :datos[k].codestpro3,
    								'codestpro4'  :datos[k].codestpro4,
    								'codestpro5'  :datos[k].codestpro5,
    						});	
    						llenarComboAceptacion(datos[k].operacion);
    						gridDetallesIngresos.store.insert(0,detspiInt);
    	  				}
    					AcumularTotalesIngGas(gridDetallesIngresos,'totalingreso');
    				}
    		  	},
    			failure: function ( result, request){ 
    				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
    			}//fin del success
    		});//fin del ajax request
    	}
    	else{
    		obtenerMensaje('procesar','','Buscando Datos');
    		var JSONObject = {
    			'operacion' : 'cargar_detspg',
    			'numdoc'    : registro.get('numdoc'),
    			'codban'    : registro.get('codban'),
    			'ctaban'    : registro.get('ctaban'),
    			'codope'    : registro.get('codope'),
    			'codban'    : registro.get('codban'),
    			'estmov'    : registro.get('estmov'),
    		}			
    		var ObjSon = JSON.stringify(JSONObject);
    		var parametros = 'ObjSon='+ObjSon; 
    		Ext.Ajax.request({
    			url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
    			params : parametros,
    			method: 'POST',
    			success: function ( resultado, request){
    				Ext.Msg.hide();
    			  	var resultado = resultado.responseText;
    			  	var objDatos = eval('(' + resultado + ')');
    			  	var datos = objDatos.raiz;
    			  	if (objDatos != ""){
    			  		gridDetallesIngresos.hide();
    			  		frmTotalIngreso.hide();
    			  		gridDetallesGastos.store.removeAll();
						frmMovimientoBanco.add(gridDetallesGastos);
						frmMovimientoBanco.add(frmTotalPresupuesto);
						gridDetallesGastos.show();
						frmTotalPresupuesto.show();
    			  		frmMovimientoBanco.doLayout();  
    					for(var k=0; k<datos.length; k++){
    						var detspgInt = new reDetSpg({
    								'spg_cuenta'  :datos[k].spg_cuenta,
    								'denominacion':datos[k].desmov,
    								'estructura'  :datos[k].codestpro,
    								'codestpro'   :datos[k].estructura,
    								'documento'   :datos[k].documento,
    								'operacion'   :datos[k].operacion,
    								'monto'       :datos[k].monto,
    								'procede'     :datos[k].procede_doc,
    								'codestpro1'  :datos[k].codestpro1,
    								'codestpro2'  :datos[k].codestpro2,
    								'codestpro3'  :datos[k].codestpro3,
    								'codestpro4'  :datos[k].codestpro4,
    								'codestpro5'  :datos[k].codestpro5,
    						});
    						llenarComboAceptacion(datos[k].operacion);
    						gridDetallesGastos.store.insert(0,detspgInt);
    	  				}
    					AcumularTotalesIngGas(gridDetallesGastos,'totalpresupuesto');
    				}
    		  	},
    			failure: function ( result, request){ 
    				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
    			}//fin del success
    		});//fin del ajax request
    	}
    	obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = {
			'operacion' : 'cargar_detscg',
			'numdoc'    : registro.get('numdoc'),
			'codban'    : registro.get('codban'),
			'ctaban'    : registro.get('ctaban'),
			'codope'    : registro.get('codope'),
			'codban'    : registro.get('codban'),
			'estmov'    : registro.get('estmov'),
		}			
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
			params : parametros,
			method: 'POST',
			success: function ( resultado, request){
				Ext.Msg.hide();
			  	var resultado = resultado.responseText;
			  	var objDatos = eval('(' + resultado + ')');
			  	var datos = objDatos.raiz;
			  	if (objDatos != ""){
			  		gridDetallesContables.store.removeAll();
					frmMovimientoBanco.add(gridDetallesContables);
					frmMovimientoBanco.add(frmTotalContable);
					gridDetallesContables.show();
					frmTotalContable.show();
			  		frmMovimientoBanco.doLayout();  
					for(var k=0; k<datos.length; k++){
						var detscgInt = new reDetScg({
								'scg_cuenta'  :datos[k].scg_cuenta,
								'descripcion' :datos[k].desmov,
								'numdoc'      :datos[k].documento,
								'debhab'      :datos[k].debhab,
								'monto'       :datos[k].monto,
								'procede'     :datos[k].procede_doc,
								'deduccion'   :datos[k].codded,
						});
						gridDetallesContables.store.insert(0,detscgInt);
	  				}
					AcumularTotalesContables();
				}
		  	},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request
    }
    
    function mostrarOperacion(valor){
    	if(valor=='CH'){
    		return 'Cheque';
    	}
    	else if(valor=='NC'){
    		return 'Nota Crédito';
    	}
    	else if(valor=='ND'){
    		return 'Nota Dédito';
    	}
    	else if(valor=='DP'){
    		return 'Deposito';
    	}
    	else if(valor=='RE'){
    		return 'Retiro';
    	}
    	else{
    		return 'Ninguno';
    	}
    }
    
    function mostrarEstatus(valor){
    	if(valor=='L'){
    		return '(L) No Contabilizable';
    	}
    	else if(valor=='C'){
    		return '(C) Contabilizado';
    	}
    	else if(valor=='O'){
    		return '(O) Original';
    	}
    	else if(valor=='A'){
    		return '(A) Anulado';
    	}
    	else if(valor=='N'){
    		return '(N) No Contabilizado';
    	}
    	else{
    		return 'Ninguno';
    	}
    }
    
    //Funcion que agrega los datos al combo de afectacion
    function llenarComboAceptacion(codigo)
	{
    	var myJSONObject ={
				"operacion": 'catalo_afectacion',
				"codope"   : Ext.getCmp('codope').getValue(),
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosafec = resultado.responseText;
				if(datosafec!='')
				{
					var DatosAfec = eval('(' + datosafec + ')');
				}
				dsAfectacion.loadData(DatosAfec);
				if(codigo!=''){
					Ext.getCmp('codafect').setValue(codigo);
				}
			}//fin del success
		});//fin del ajax request	
	}
    
    function llenarComboConcepto(codigo)
	{
		var myJSONObject ={
				"operacion": 'comboconcepto',
				"mov":Ext.getCmp('codope').getValue(),
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : rutae,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosc = resultado.responseText;  
				if(datosc!='')
				{
					var DatosCon = eval('(' + datosc + ')');
				}
				dsConcepto.loadData(DatosCon);
				if(codigo!=''){
					Ext.getCmp('codtipcon').setValue(codigo);
				}
			}
		});
	}
    
    function destinoSeleccionado(){ //Depende de la seleccion si proveedor o beneficiario, abre su catalogo.
    	
    	valor1=Ext.getCmp('tipoproben').getValue();	
    	if(valor1=='P'){
    		var reVentana = Ext.data.Record.create([
    		      {name: 'cod_pro'},
    		      {name: 'nompro'},
    		      {name: 'dirpro'},
    		      {name: 'rifpro'},
    		      {name: 'fecvenrnc'},
    		      {name: 'codban'},
    		      {name: 'nomban'},
    		      {name: 'ctaban'},
    		      {name: 'dencta'}
    		]);

    		var dsVentana =  new Ext.data.Store({
    			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    		});

    		var cmVentana = new Ext.grid.ColumnModel([
    		      {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
    		      {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
    		      {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
    		      {header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
    		      {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'}
    		]);

    		gridVentanaProveedor = new Ext.grid.GridPanel({
    			width:650,
    			height:260,
    			frame:true,
    			title:"",
    			style: 'position:absolute;left:15px;top:210px',
    			autoScroll:true,
    			border:true,
    			ds: dsVentana,
    			cm: cmVentana,
    			stripeRows: true,
    			viewConfig: {forceFit:true}
    		});

    		gridVentanaProveedor.on({
    			'rowdblclick': {
	    			fn: function(grid, numFila, evento){
		    			var registro = grid.getStore().getAt(numFila);
				    	Ext.getCmp('nombre').setValue(registro.get('nompro'));	
						Ext.getCmp('cat_cod_pro').setValue(registro.get('cod_pro'));
						gridVentanaProveedor.destroy();
						ventanaEstructura.destroy();
	    			}
    			}
    		});

    		var formVentanaCatalogo= new Ext.FormPanel({
    			width: 690,
    			height: 520,
    			title: '',
    			style: 'position:absolute;left:7px;top:0px',
    			frame: true,
    			autoScroll:false,
    			items: [{
	    				xtype:"fieldset", 
	    				title:'Datos del Proveedor',
	    				style: 'position:absolute;left:15px;top:5px',
	    				border:true,
	    				height:185,
	    				cls: 'fondo',
	    				width:650,
	    				items:[{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:15px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'C&#243;digo',
				    							name: 'codigo',
				    							id: 'catcodi_pro',									
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
				    							changeCheck: function(){
				    								var textvalor = this.getValue();
				    								dsVentana.filter('cod_pro',textvalor,true);
				    								if(String(textvalor) !== String(this.startValue)){
				    									this.fireEvent('change', this, textvalor, this.startValue);
				    								} 
				    							}, 
				    							initEvents: function(){
				    								AgregarKeyPress(this);
				    							}
				    						}]
		    							}]
	    						},
	    						{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:45px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'Nombre',
				    							name: 'nombre',
				    							id: 'catnombpro',
				    							width: 300,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('nompro',v);
					    							if(String(v) !== String(this.startValue)){
					    								this.fireEvent('change', this, v, this.startValue);
					    							} 
					    						},							 
					    						initEvents : function(){
					    							AgregarKeyPress(this);
					    						}
					    						}]
		    							}]
	    						},
	    						{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:75px',
		    					items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'Direcci&#243;n',
				    							name: 'direccion',
				    							id: 'catdirecpro',
				    							width: 450,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('dirpro',v);
					    							if(String(v) !== String(this.startValue)){
					    								this.fireEvent('change', this, v, this.startValue);
					    							} 
					    						},							 
					    						initEvents : function(){
					    							AgregarKeyPress(this);
					    						}
					    						}]
		    							}]
	    						},
	    						{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:105px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'R.I.F',
				    							name: 'rif',
				    							id: 'catrifprov',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('rifpro',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
				    								} 
				    							},							 
				    							initEvents : function(){
				    								AgregarKeyPress(this);
				    							},
				    						}]
		    							}]
	    						},
			    				{	
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:300px;top:109px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 400,
			    						items: [{
				    							xtype: 'label',
				    							text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
				    							disabled: true
				    						}]
			    						}]
			    				},
			    				{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:135px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'datefield',
				    							labelSeparator :'',
				    							fieldLabel: 'Fecha Desde',
				    							name: 'fecdesde',
				    							id: 'catfecdes',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'1900-01-01',
				    							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('fecvenrnc',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
				    								} 
				    							},							 
				    							initEvents : function(){
				    								AgregarKeyPress(this);
				    							}
				    						}]
			    					}]
			    				},
			    				{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:300px;top:135px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'datefield',
				    							labelSeparator :'',
				    							fieldLabel: 'Fecha Hasta',
				    							name: 'fechasta',
				    							id: 'catfechas',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'1900-01-01',
				    							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('fecvenrnc',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
				    								} 
				    							},							 
				    							initEvents : function(){
				    								AgregarKeyPress(this);
				    							}
				    						}]
		    						}]
			    				},
			    				{
		    					layout:"column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:560px;top:135px',
		    					border:false,
		    					items:[{
			    						layout:"form",
			    						border:false,
			    						items:[{					
				    							xtype: 'button',
				    							labelSeparator :'',
				    							fieldLabel: '',
				    							id: 'btnBuscarBene',
				    							text: 'Buscar',
				    							width: 300,
				    							height: 300,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							iconCls: 'menubuscar',
				    							handler: function()
				    							{
				    							if((Ext.getCmp('catcodi_pro').getValue() == '') && (Ext.getCmp('catnombpro').getValue() == '') 
				    									&& (Ext.getCmp('catdirecpro').getValue() == '') && (Ext.getCmp('catrifprov').getValue() == '')
				    									&& (Ext.getCmp('catfecdes').getValue() == '') && (Ext.getCmp('catfechas').getValue() == ''))
				    							{
				    								Ext.Msg.show({
				    									title:'Mensaje',
				    									msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
				    									buttons: Ext.Msg.OK,
				    									icon: Ext.MessageBox.INFO
				    								});
				    							}
				    							else{
				    								obtenerMensaje('procesar','','Buscando Datos');
				
				    								var codpro  = Ext.getCmp('catcodi_pro').getValue();
				    								var nompro  = Ext.getCmp('catnombpro').getValue();
				    								var dirpro  = Ext.getCmp('catdirecpro').getValue();
				    								var rifpro  = Ext.getCmp('catrifprov').getValue();
				    								if ((Ext.getCmp('catfecdes').getValue() != '') && (Ext.getCmp('catfechas').getValue() != '')){
				    									var fecdes  = Ext.getCmp('catfecdes').getValue().format('Y-m-d');
				    									var fechas  = Ext.getCmp('catfechas').getValue().format('Y-m-d');
				    								}
				    								else{
				    									var fecdes = Ext.getCmp('catfecdes').getValue();
				    									var fechas  = Ext.getCmp('catfechas').getValue();
				    								}

				    								var JSONObject = {
				    										'operacion'	: 'catalogo',
				    										'codi_pro'  : codpro,
				    										'nombpro'   : nompro,
				    										'direcpro' 	: dirpro,
				    										'rifprov'   : rifpro,
				    										'fecdes'   	: fecdes,
				    										'fechas' 	: fechas
				    								}			
				    								var ObjSon = JSON.stringify(JSONObject);
				    								var parametros = 'ObjSon='+ObjSon; 
				    								Ext.Ajax.request({
				    									url : '../../controlador/rpc/sigesp_ctr_rpc_proveedor.php',
				    									params : parametros,
				    									method: 'POST',
				    									success: function ( resultado, request){
					    									Ext.Msg.hide();
					    									var datos = resultado.responseText;
					    									var objetoProveedores = eval('(' + datos + ')');
					    									if(objetoProveedores!=''){
					    										if(objetoProveedores!='0'){
					    											if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
					    												Ext.MessageBox.show({
					    													title:'Advertencia',
					    													msg:'No existen datos para mostrar',
					    													buttons: Ext.Msg.OK,
					    													icon: Ext.MessageBox.WARNING
					    												});
					    											}
					    											else{
					    												gridVentanaProveedor.store.loadData(objetoProveedores);
					    											}
					    										}
					    										else{
					    											Ext.MessageBox.show({
					    												title:'Advertencia',
					    												msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
					    												buttons: Ext.Msg.OK,
					    												icon: Ext.MessageBox.WARNING
					    											});
					    										}
					    									}
				    									}	
				    								});
				    							 }
				    							}
			    							}]
		    							}]
			    				}] 
    					},gridVentanaProveedor,
    					{
	    				layout:"column",
	    				defaults:{border: false},
	    				style:'position:absolute;left:500px;top:469px', 
	    				border:false,
	    				items:[{
		    					buttons: [{
		    						text:'Aceptar',  
		    						handler: function()
		    						{
			    						var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
			    						if(registro!= undefined)
			    						{
			    	        		    	Ext.getCmp('nombre').setValue(registro.get('nompro'));	
			    	    					Ext.getCmp('cat_cod_pro').setValue(registro.get('cod_pro'));
			    	    					gridVentanaProveedor.destroy();
			    	    					ventanaEstructura.destroy();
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
		    						text: 'Salir',
		    						handler: function()
		    						{
		    							gridVentanaProveedor.destroy();
		    							ventanaEstructura.destroy();
		    						}
		    					}]
		    				}]
    					}]
    		});
    		var ventanaEstructura = new Ext.Window({
    			width:704,
    			height:543,
    			border:false,
    			modal: true,
    			closable:false,
    			frame:true,
    			title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
    			items:[formVentanaCatalogo]
    		});

    		function act_data_store_proveedores(criterio,cadena){
    			dsVentana.filter(criterio,cadena);
    		}
    		ventanaEstructura.show();  
    	}
        else if(valor1=='B'){	
        	var reVentana = Ext.data.Record.create([
        	      {name: 'ced_bene'},
        	      {name: 'nombene'},
        	      {name: 'apebene'},
        	      {name: 'dirbene'},
        	      {name: 'codban'},
        	      {name: 'nomban'},
        	      {name: 'ctaban'},
        	      {name: 'dencta'}
        	]);

        	var dsVentana =  new Ext.data.Store({
        		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
        	});

        	var cmVentana = new Ext.grid.ColumnModel([
        	      {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
        	      {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
        	      {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
        	      {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
        	]);

        	gridVentanaBeneficiario = new Ext.grid.GridPanel({
        		width:550,
        		height:270,
        		frame:true,
        		title:"",
        		style: 'position:absolute;left:15px;top:140px',
        		autoScroll:true,
        		border:true,
        		ds: dsVentana,
        		cm: cmVentana,
        		stripeRows: true,
        		viewConfig: {forceFit:true}
        	});

        	gridVentanaBeneficiario.on({
        		'rowdblclick': {
	        		fn: function(grid, numFila, evento){
		        		var registro = grid.getStore().getAt(numFila);
				    	Ext.getCmp('nombre').setValue(registro.get('nombene'));
						Ext.getCmp('cat_ced_bene').setValue(registro.get('ced_bene'))
						gridVentanaBeneficiario.destroy();
						ventanaEstructura.destroy();	
	        		}
	        	}
        	});

        	var formVentanaCatalogo= new Ext.FormPanel({
        		width: 590,
        		height: 462,
        		title: '',
        		style: 'position:absolute;left:7px;top:0px',
        		frame: true,
        		autoScroll:false,
        		items: [{
	        			xtype:"fieldset", 
	        			title:'Datos del Beneficiario',
	        			style: 'position:absolute;left:15px;top:5px',
	        			border:true,
	        			height:120,
	        			width:550,
	        			cls: 'fondo',
	        			items:[{
		        				layout: "column",
		        				defaults: {border: false},
		        				style: 'position:absolute;left:15px;top:15px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'C&#243;digo',
				        						name: 'codigo',
				        						id: 'catcedulabene',									
				        						width: 150,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
				        						changeCheck: function(){
				        							var v = this.getValue();
				        							act_data_store_beneficiarios('ced_bene',v);
				        							if(String(v) !== String(this.startValue)){
				        								this.fireEvent('change', this, v, this.startValue);
				        							} 
				        						},							 
				        						initEvents : function(){
				        							AgregarKeyPress(this);
				        						}
				        					}]
		        					}]
	        					},
	        					{
		        				layout: "column",
		        				defaults: {border: false},
		        				style: 'position:absolute;left:15px;top:45px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'Nombre',
				        						name: 'nombre',
				        						id: 'catnombrebene',
				        						width: 350,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						changeCheck: function(){
					        						var v = this.getValue();
					        						act_data_store_beneficiarios('nombene',v);
					        						if(String(v) !== String(this.startValue)){
					        							this.fireEvent('change', this, v, this.startValue);
					        						} 
					        					},							 
					        					initEvents : function(){
					        						AgregarKeyPress(this);
					        					}
				        					}]
		        					}]
	        					},
	        					{
		        				layout: "column",
		        				defaults: {border: false},
		        				style: 'position:absolute;left:15px;top:75px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'Apellido',
				        						name: 'apellido',
				        						id: 'catapellidobene',
				        						width: 350,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						changeCheck: function(){
					        						var v = this.getValue();
					        						act_data_store_beneficiarios('apebene',v);
					        						if(String(v) !== String(this.startValue)){
					        							this.fireEvent('change', this, v, this.startValue);
					        						} 
					        					},							 
					        					initEvents : function(){
					        						AgregarKeyPress(this);
					        					}
				        					}]
		        					}]
	        					},
	        					{
		        				layout:"column",
		        				defaults: {border: false},
		        				style: 'position:absolute;left:450px;top:75px',
		        				border:false,
		        				items:[{
			        					layout:"form",
			        					border:false,
			        					items:[{					
				        						xtype: 'button',
				        						labelSeparator :'',
				        						fieldLabel: '',
				        						id: 'btnBuscarBene',
				        						text: 'Buscar',
				        						width: 300,
				        						height: 300,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						iconCls: 'menubuscar',
				        						handler: function(){
				        							if ((Ext.getCmp('catcedulabene').getValue() == '') && (Ext.getCmp('catnombrebene').getValue() == '') && (Ext.getCmp('catapellidobene').getValue() == '')){
				        								Ext.Msg.show({
				        								title:'Mensaje',
				        								msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
				        								buttons: Ext.Msg.OK,
				        								icon: Ext.MessageBox.INFO
				        								});
				        							}
				        							else{
					        							obtenerMensaje('procesar','','Buscando Datos');
					
					        							var ced_bene  = Ext.getCmp('catcedulabene').getValue();
					        							var nombene  = Ext.getCmp('catnombrebene').getValue();
					        							var apebene  = Ext.getCmp('catapellidobene').getValue();
					
					        							var JSONObject = {
					        									'operacion'    : 'buscarBeneficiarios',
					        									'cedulabene'   : ced_bene,
					        									'nombrebene'   : nombene,
					        									'apellidobene' : apebene
					        							}			
					        							var ObjSon = JSON.stringify(JSONObject);
					        							var parametros = 'ObjSon='+ObjSon; 
					        							Ext.Ajax.request({
					        								url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
					        								params : parametros,
					        								method: 'POST',
					        								success: function ( resultado, request){
						        								Ext.Msg.hide();
						        								var datos = resultado.responseText;
						        								var objetoProveedores = eval('(' + datos + ')');
						        								if(objetoProveedores!=''){
						        									if(objetoProveedores!='0'){
						        										if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
						        											Ext.MessageBox.show({
						        												title:'Advertencia',
						        												msg:'No existen datos para mostrar',
						        												buttons: Ext.Msg.OK,
						        												icon: Ext.MessageBox.WARNING
						        											});
						        										}
						        										else{
						        											gridVentanaBeneficiario.store.loadData(objetoProveedores);
						        										}
						        									}
						        									else{
						        										Ext.MessageBox.show({
						        											title:'Advertencia',
						        											msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
						        											buttons: Ext.Msg.OK,
						        											icon: Ext.MessageBox.WARNING
						        										});
						        									}
						        								}
					        								}	
					        							});
					        						}
					        					}
			        						}]
		        					}]
	        					}]
        				},gridVentanaBeneficiario,
        				{
	        			layout:"column",
	        			defaults:{border: false},
	        			style:'position:absolute;left:400px;top:412px', 
	        			border:false,
	        			items:[{
		        				buttons: [{
				        					text:'Aceptar',  
				        					handler: function()
				        					{
					        					var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
					        					if(registro!= undefined)
					        					{
					                		    	Ext.getCmp('nombre').setValue(registro.get('nombene'));
					                				Ext.getCmp('cat_ced_bene').setValue(registro.get('ced_bene'))
					                				gridVentanaBeneficiario.destroy();
					                				ventanaEstructura.destroy();	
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
				        					text: 'Salir',
				        					handler: function()
				        					{
				        						ventanaEstructura.destroy();
				        					}
				        				}]
	        				}]
        				}]  
        	});
        	
        	var ventanaEstructura = new Ext.Window({
        		width:604,
        		height:490,
        		border:false,
        		modal: true,
        		closable:false,
        		frame:true,
        		title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
        		items:[formVentanaCatalogo]
        	});

        	function act_data_store_beneficiarios(criterio,cadena)
        	{
        		dsVentana.filter(criterio,cadena);
        	}
        	ventanaEstructura.show();
    	 }
    } 
}

function irGuardar(){
	var cadjson = '';
	var valido = true;
	var estbpd = 'M';
	var codope = Ext.getCmp('codope').getValue();
	var status = Ext.getCmp('estmov').getValue();
	var estmodordpag = Ext.getCmp('codafect').getValue();
	montotmov = Ext.getCmp('monto').getValue();
	montotmov = parseFloat(ue_formato_operaciones(montotmov));
	montotdis = Ext.getCmp('dispmov').getValue();
	montotdis = parseFloat(ue_formato_operaciones(montotdis));
	montotcon = Ext.getCmp('ncdif').getValue();
	montotcon = parseFloat(ue_formato_operaciones(montotcon));
	montoting = Ext.getCmp('totalingreso').getValue();
	montoting = parseFloat(ue_formato_operaciones(montoting));
	montotgas = Ext.getCmp('totalpresupuesto').getValue();
	montotgas = parseFloat(ue_formato_operaciones(montotgas));
	if(Ext.getCmp('blNCo').checked){
		estbpd = 'C';
		status = 'L';
	}
	if(status=='C' && status=='O' && status=='A'){
		alert("No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado !!!");
		valido = false;
	}
	if(status=='P'){
		alert("No puede realizar esta operacion el movimiento ya fue Procesado !!!");
		valido = false;
	}
	if(status!='L'){
		if(Ext.getCmp('ncdif').getValue()!=formatoNumericoMostrar(0,2,'.',',','','','-','')){
			alert("La diferencia en el detalle contable debe ser 0,00 !!!");
			valido = false;
		}
		if(Ext.getCmp('numordpagmin').getValue()!='' && Ext.getCmp('codtipfon').getValue()!='' && 
				(Ext.getCmp('codope').getValue()=='CH' || Ext.getCmp('codope').getValue()=='ND') && valido)
	    {
		   if(montotmov>montotdis)
		   {
			   alert("Monto del Movimiento supera el Monto Disponible de la Orden de Pago Ministerio !!!");
			   valido = false;
		   }
		}
		if(montotmov<montotcon)
		{
			alert("El monto total del movimiento no debe ser inferior a los asientos contables realizados !!!");
			valido = false;
		}
		if(codope=='NC' || codope=='DP'){
			if(montotmov<montoting){
				alert("La Sumatoria de los Detalles Presupuestarios de Ingreso, No coincide con el Monto del Documento !!!");
				valido = false;
			}
		}
		if(codope=='CH' || codope=='ND' || codope=='RE'){
			if(montotmov<montotgas){
				alert("La Sumatoria de los Detalles Presupuestarios de Gasto, No coincide con el Monto del Documento !!!");
				valido = false;
			}
		}
	}
	if(valido){
		var codfuefin = "--";
		if(Ext.getCmp('hidcodfuefin').getValue()!=''){
			var codfuefin = Ext.getCmp('hidcodfuefin').getValue();
		}
		cadjson = "{'operacion':'incluir', 'estbpd':'"+estbpd+"','actualizar':'"+Actualizar+"','estmodordpag':'"+estmodordpag+"', "+getJsonFormulario(frmMovimientoBanco); 
		cadjson += ",'detallesScg':[";
		var numDetalle = 0;
		gridDetallesContables.store.each(function (reDetCont){
			if(numDetalle==0){
				cadjson +="{'scg_cuenta':'"+reDetCont.get('scg_cuenta')+"','procede_doc':'"+reDetCont.get('procede')+"'," +
						   "'desmov':'"+reDetCont.get('descripcion')+"','documento':'"+reDetCont.get('numdoc')+"'," +
						   "'debhab':'"+reDetCont.get('debhab')+"','monto':'"+reDetCont.get('monto')+"'," +
						   "'codded':'"+reDetCont.get('deduccion')+"'}";
			}
	        else{
				cadjson +=",{'scg_cuenta':'"+reDetCont.get('scg_cuenta')+"','procede_doc':'"+reDetCont.get('procede')+"'," +
						   "'desmov':'"+reDetCont.get('descripcion')+"','documento':'"+reDetCont.get('numdoc')+"'," +
						   "'debhab':'"+reDetCont.get('debhab')+"','monto':'"+reDetCont.get('monto')+"'," +
						   "'codded':'"+reDetCont.get('deduccion')+"'}";
	        }
	        numDetalle++;
		});
		cadjson += "],'detallesSpi':[";
		numDetalle = 0;
		if(gridDetallesIngresos!=undefined){
			gridDetallesIngresos.store.each(function (reDetIng){
				if(numDetalle==0){
					cadjson +="{'spicuenta':'"+reDetIng.get('spi_cuenta')+"','documento':'"+reDetIng.get('documento')+"'," +
							   "'desmov':'"+reDetIng.get('denominacion')+"','procede_doc':'"+reDetIng.get('procede')+"'," +
							   "'operacion':'"+reDetIng.get('operacion')+"','monto':'"+reDetIng.get('monto')+"'," +
							   "'codestpro1':'"+reDetIng.get('codestpro1')+"','codestpro2':'"+reDetIng.get('codestpro2')+"'," +
							   "'codestpro3':'"+reDetIng.get('codestpro3')+"','codestpro4':'"+reDetIng.get('codestpro4')+"'," +
							   "'codestpro5':'"+reDetIng.get('codestpro5')+"','estcla':'"+reDetIng.get('estcla')+"'," +
							   "'codfuefin':'"+codfuefin+"'}";
				}
		        else{
					cadjson +=",{'spicuenta':'"+reDetIng.get('spi_cuenta')+"','documento':'"+reDetIng.get('documento')+"'," +
							   "'desmov':'"+reDetIng.get('denominacion')+"','procede_doc':'"+reDetIng.get('procede')+"'," +
							   "'operacion':'"+reDetIng.get('operacion')+"','monto':'"+reDetIng.get('monto')+"'," +
							   "'codestpro1':'"+reDetIng.get('codestpro1')+"','codestpro2':'"+reDetIng.get('codestpro2')+"'," +
							   "'codestpro3':'"+reDetIng.get('codestpro3')+"','codestpro4':'"+reDetIng.get('codestpro4')+"'," +
							   "'codestpro5':'"+reDetIng.get('codestpro5')+"','estcla':'"+reDetIng.get('estcla')+"'," +
							   "'codfuefin':'"+codfuefin+"'}";
		        }
		        numDetalle++;
			});
		}
		cadjson += "],'detallesSpg':[";
		numDetalle = 0;
		if(gridDetallesGastos!=undefined){
			gridDetallesGastos.store.each(function (reDetGas){
				if(numDetalle==0){
					cadjson +="{'spgcuenta':'"+reDetGas.get('spg_cuenta')+"','codestpro1':'"+reDetGas.get('codestpro1')+"'," +
							   "'codestpro2':'"+reDetGas.get('codestpro2')+"','codestpro3':'"+reDetGas.get('codestpro3')+"'," +
							   "'codestpro4':'"+reDetGas.get('codestpro4')+"','codestpro5':'"+reDetGas.get('codestpro5')+"'," +
							   "'documento':'"+reDetGas.get('documento')+"','desmov':'"+reDetGas.get('denominacion')+"'," +
							   "'procede_doc':'"+reDetGas.get('procede')+"','monto':'"+reDetGas.get('monto')+"'," +
							   "'operacion':'"+reDetGas.get('operacion')+"','estcla':'"+reDetGas.get('estcla')+"'," +
							   "'codfuefin':'"+codfuefin+"'}";
				}
		        else{
					cadjson +=",{'spgcuenta':'"+reDetGas.get('spg_cuenta')+"','codestpro1':'"+reDetGas.get('codestpro1')+"'," +
							   "'codestpro2':'"+reDetGas.get('codestpro2')+"','codestpro3':'"+reDetGas.get('codestpro3')+"'," +
							   "'codestpro4':'"+reDetGas.get('codestpro4')+"','codestpro5':'"+reDetGas.get('codestpro5')+"'," +
							   "'documento':'"+reDetGas.get('documento')+"','desmov':'"+reDetGas.get('denominacion')+"'," +
							   "'procede_doc':'"+reDetGas.get('procede')+"','monto':'"+reDetGas.get('monto')+"'," +
							   "'operacion':'"+reDetGas.get('operacion')+"','estcla':'"+reDetGas.get('estcla')+"'," +
							   "'codfuefin':'"+codfuefin+"'}";
		        }
		        numDetalle++;
			});
		}
		cadjson += "]}";
		try {
			var objjson = Ext.util.JSON.decode(cadjson);
			if (typeof(objjson) == 'object') {
				var parametros = 'ObjSon=' + cadjson;
				Ext.Ajax.request({ 
					url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
					params : parametros,
					method: 'POST',
					success: function ( result, request){
						datos = result.responseText;
						Ext.Msg.hide();
						var datajson = eval('(' + datos + ')');
						if(datajson.raiz.valido)
						{	
							Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
							irNuevo();
							Actualizar=null;
						}
						else{
							Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
						}
					}	
				});
			}
		}	
		catch(e){
				//alert('Verifique los datos, esta insertando caracteres invalidos '+e);
		}
	}
}

function irEliminar(){
	var procede = 'SCBMOV';
	function respuesta(btn){
		if(btn=='yes'){
			var estbpd = 'M';
			if(Ext.getCmp('blNCo').checked){
				estbpd = 'C';
			}
			cadjson = "{'operacion':'eliminar', 'estbpd':'"+estbpd+"', 'procede':'"+procede+"', "+getJsonFormulario(frmMovimientoBanco)+"}"; //getItems(frmMovimientoBanco,'incluir','N',null,null);
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irNuevo();
								Actualizar=null;
							}
							else{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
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
		var valido = true;
		var status = Ext.getCmp('estmov').getValue();
		var codope = Ext.getCmp('codope').getValue();
		var numcarord = Ext.getCmp('numcarord').getValue();
		if(codope!='CH' && numcarord==""){
			 if (status!='C' && status!='O' && status!='A'){
				 if(status!='P'){
					 Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta); 
				 }
				 else
				 {
				 	alert("No puede eliminar el movimiento, ya fue Procesado");
				 }
			 }
			 else
		     {
				 if(status=='C')
				 {
					 alert("No puede eliminar el movimiento, ya fue Contabilizado");
				 }
				 else if(status=='O' || status=='A')
				 {
					 alert("No puede eliminar el movimiento, Anulado");
				 }
				 else
				 {
					 alert("No puede eliminar el movimiento, ya fue Conciliado");
				 }
		     }
		}
		else
	    {
			if(codope=="CH")
			{
				alert("Los Cheques deben ser eliminados a través de Eliminación de Cheques no Contabilizados");
			}
			else
			{
				alert("Las Carta Orden deben ser eliminadas a través de Eliminación de Carta Orden no Contabilizada");
			}
	    }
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

function irImprimir()
{
	var JSONObjectReporte = 
	{
			'codban' : Ext.getCmp('codban').getValue(),
			'ctaban' : Ext.getCmp('ctaban').getValue(),
			'numdoc' : Ext.getCmp('numdoc').getValue(),
			'chevau' : Ext.getCmp('chevau').getValue(),
			'codope' : Ext.getCmp('codope').getValue()
	}
	var ObjSonImp = JSON.stringify(JSONObjectReporte);
	if(Ext.getCmp('impcarord').checked){
		reporte = Ext.getCmp('reportecarord').getValue();
		window.open("reportes/"+reporte+"?ObjSon="+ObjSonImp,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes")
	}
	else{
		if((Ext.getCmp('numdoc').getValue()!="")&&(Ext.getCmp('codban').getValue()!="")&&(Ext.getCmp('ctaban').getValue()!="")&&(Ext.getCmp('codope').getValue()=="CH"))
		{
			if(Ext.getCmp('estmov').getValue()=='A'){
				reporte = Ext.getCmp('reportechanu').getValue();
			}
			else{
				reporte = Ext.getCmp('reportech').getValue();
			}

			window.open("reportes/"+reporte+"?ObjSon="+ObjSonImp,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes")
		}
		else if((Ext.getCmp('numdoc').getValue()!="")&&(Ext.getCmp('codban').getValue()!="")&&(Ext.getCmp('ctaban').getValue()!="")&&(Ext.getCmp('codope').getValue()!="CH")&&(Ext.getCmp('codope').getValue()!=""))
		{
			if(Ext.getCmp('estmov').getValue()!="A")
			{
				reporte = Ext.getCmp('reportemovbco').getValue();
				window.open("reportes/"+reporte+"?ObjSon="+ObjSonImp,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes")
			}
			else
			{
				alert("El documento está anulado y no puede ser impreso !!!");
			}	
		}
		else
		{
			if(Ext.getCmp('estmov').getValue()=="A")
				alert("El documento está anulado y no puede ser impreso !!!");
			else
				alert("Seleccione un documento valido, o que ya este registrado !!!");
		}
	}
}