/**
 * 
 */
var fromReporteHojaTrabajo = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del nivel
	var nivel = [['1', '1'], 
	             ['2', '2'], 
	             ['3', '3'],
	             ['4', '4'],
	             ['5', '5'],
	             ['6', '6'],
	             ['7', '7']];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : nivel 
	});
	
	//--------------------------------------------------------------------------------------------

	fieldset = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: 'Período',
		style: 'position:absolute;left:15px;top:15px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 35,
						items: [{
								xtype: "datefield",
								labelSeparator: '',
								fieldLabel: 'Desde',
								id: 'fechadesde',
								allowBlank: true,
								width: 120,
								value: new Date().format('01/m/Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
						}]
				},
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:440px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 35,
						items: [{
								xtype: "datefield",
								labelSeparator: '',
								fieldLabel: 'Hasta',
								id: 'fechahasta',
								width: 120,
								value: new Date().format('d/m/Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	fieldsetdos = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: '',
		style: 'position:absolute;left:15px;top:92px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:220px;top:20px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 45,
						items: [{
								xtype: 'combo',
								labelSeparator: '',
								fieldLabel: 'Nivel',
								id: 'nivel',
								store: stTipo,
								editable: false,
								displayField: 'col',
								valueField: 'tipo',
								typeAhead: true,
								triggerAction: 'all',
								mode: 'local',
								emptyText: '1',
								listWidth: 100,
								width: 100,
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteHojaTrabajo = new Ext.FormPanel({
		applyTo: 'formReporteHojaTrabajo',
		width:690,
		height: 230,
		title: "<H1 align='center'>Hoja de Trabajo</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldset,fieldsetdos]
		});	
		     
		fromReporteHojaTrabajo.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteHojaTrabajo);
	}
	
	function irImprimir(){
		var valido=true;
		var nivel='1';
		if(Ext.getCmp('nivel').getValue()){
			nivel = Ext.getCmp('nivel').getValue();
		}
		var fecdes = Ext.getCmp('fechadesde').getValue().format('Y-m-d');
		var fechas = Ext.getCmp('fechahasta').getValue().format('Y-m-d');
		if(fecdes>fechas){
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El rango del período, no es válido!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
		    });
			valido=false;
		}
		if(valido){
			pagina="reportes/sigesp_scf_rpp_hoja_trabajo.php?fecdes="+fecdes+"&fechas="+fechas;
			pagina=pagina+"&nivel="+nivel+"&tiporeporte="+"0";
			window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			irCancelar();
		}
	}
