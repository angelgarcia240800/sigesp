///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 15-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de notas debito o credito
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmDebitoCredito = null;  //instancia del formulario de notas debito o credito
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO NOTAS DEBITO O CREDITO
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(350));
	frmDebitoCredito = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 700,
	height: 140,
	title: "<H1 align='center'>Notas de D&#233;bito o Cr&#233;dito</H1>",
	frame: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
			title:'',
			style:'position:absolute;left:10px;top:5px',
			border:true,
			width:670,
			cls :'fondo',
			height:90,
			items:[{
					style:'position:absolute;left:20px;top:18px',
					layout:"column",
					border:false,
					height:20,
					items: [{
							xtype:'label',
							style:'font-weight:bold;border:none',
							text:'Fecha de Período',
							id:'label',
							width:900		
						}]
					},
					{
					style:'position:absolute;left:170px;top:15px',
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
									 name:'fechades',
									 id:'fecdes',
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
					style:'position:absolute;left:440px;top:15px',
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
									 name:'fechahas',
									 id:'fechast',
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
					style:'position:absolute;left:20px;top:50px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Generar Cr&#233;dito o D&#233;bito',
									 id:'btnSeleccionar',
									 iconCls:'bmenuaceptar',
									 listeners: {
										'click': function ()
										{
											alert("AQUI SE DEBE GENERAR UN XML");	
										}
									}
								}]
						}]
					},
					{
					style:'position:absolute;left:507px;top:50px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Solicitar Autorizaci&#243;n',
									 id:'btnDeseleccionar',
									 iconCls:'bmenuaceptar',
									 listeners: {
										'click': function ()
										{
											alert("REVISAR VERSION 1");	
										}
									}
								}]
							}]
					}]
			}]
	});			
});