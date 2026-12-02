///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 16-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de listado de ordenes de pago directo
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmOrdenPago = null;  //instancia del formulario de listado de ordenes de pago directo
var Actualizar = null;
barraherramienta = true;
var fechaPrimera = obtenerPrimerDiaMes();
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 		INICIO DEL FORMULARIO LISTADO DE ORDENES DE PAGO DIRECTO
//**********************************************************************************************************************************
	//Creando el campo de concepto 
	var concepto = Ext.data.Record.create([
							{name: 'codconmov'},
							{name: 'denconmov'}
					]);
	
	var dsconcepto = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},concepto)
	  			});
						
	var cmconcepto = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codconmov'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denconmov'}
				]);
	//fin creando datastore y columnmodel para el catalogo de concepto 
	
	//componente campocatalogo para el campo concepto
	cmbconcepto = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Conceptos de Movimiento</H1>",
			id: 'catalogoconcepto',
			anchoformbus: 450,
			altoformbus:130,
			anchogrid: 450,
			altogrid: 400,
			anchoven: 500,
			altoven: 400,
			datosgridcat: dsconcepto,
			colmodelocat: cmconcepto,
			rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_documentos.php',
			parametros: "ObjSon={'operacion': 'catalogo_concepto'",
			arrfiltro:[{etiqueta:'C&#243;digo',id:'codicon',valor:'codconmov'},
					   {etiqueta:'Nombre',id:'nombcon',valor:'denconmov'}],
			posicion:'position:absolute;left:15px;top:30px',
			tittxt:'Concepto',
			idtxt:'codconmov',
			campovalue:'codconmov',
			anchoetiquetatext:80,
			anchotext:150,
			anchocoltext:0.35,
			idlabel:'nomcon',
			labelvalue:'denconmov',
			anchocoletiqueta:0.65,
			anchoetiqueta:300,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'',
			allowblank:true
});
	//fin componente para el campo concepto
//----------------------------------------------------------------------------------------------------------------------------------	
	//creando store para el ordenar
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
	//fin creando store para el combo ordenar

	//creando objeto combo ordenar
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
	frmOrdenPago = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 180,
		title: "<H1 align='center'>Listado de Ordenes de Pago Directo</H1>",
		frame: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:10px',
		    	border:true,
		    	width: 720,
		    	cls :'fondo',
		    	height: 135,
				items: [{
						style:'position:absolute;left:95px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										columns: [150, 150],
										id:'codsincon',		
										binding:true,
										items: [{
													boxLabel: "Sin Detalle", 
													name: "rbstipopb", 
													inputValue: 'S' 
												},
												{
													boxLabel: "Con Detalle", 
													name: "rbstipopb", 
													inputValue: 'C'
												}]
									}]
							}]
						},
						cmbconcepto.fieldsetCatalogo,
						{
						style:'position:absolute;left:25px;top:70px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:80,
								items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Desde',
										 name:'fechades',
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
						style:'position:absolute;left:460px;top:70px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:80,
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
						style:'position:absolute;left:25px;top:100px',
						layout:"column",
						border:false,
						items: [{
									layout:"form",
									border:false,
									labelWidth:80,
									items: [cmbordenar]
								}]
						}]
	 			}]
	});			
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var codban2 = '';
	var ctaban2 = '';
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	fecdes2 = fecdes2.format(Date.patterns.fechacorta);
	fechas2 = fechas2.format(Date.patterns.fechacorta);
	var codope = 'OP';
	
	if(Ext.getCmp('codsincon').items.items[0].checked)
	{
		var JSONObject = {
				'codconmov'	 : Ext.getCmp('codconmov').getValue(),
				'codban'     : codban2,
				'ctaban'     : ctaban2,
				'fecdes'     : fecdes2,
				'fechas'     : fechas2,
				'codord'	 : Ext.getCmp('codord').getValue(),
				'codope'	 : codope
		}
		var ObjSon = JSON.stringify(JSONObject);	 
		window.open("reportes/sigesp_scb_rpp_listado_op.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
	}
	else if(Ext.getCmp('codsincon').items.items[1].checked)
	{
		var JSONObject = {
				'codconmov'	 : Ext.getCmp('codconmov').getValue(),
				'codban'     : codban2,
				'ctaban'     : ctaban2,
				'fecdes'     : fecdes2,
				'fechas'     : fechas2,
				'codord'	 : Ext.getCmp('codord').getValue(),
				'codope'	 : codope
		}
		var ObjSon = JSON.stringify(JSONObject);	 
		window.open("reportes/sigesp_scb_rpp_listado_detalle_op.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
	}
	else
	{
		Ext.Msg.show({
					  title:'Mensaje',
					  msg:'Debe seleccionar si desea el Reporte Sin Detalle / Con Detalle',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.INFO
					  });
	}
}
