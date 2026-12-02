/**
 * 
 */
var fromReporteCierreServicios = null; //varibale para almacenar la instacia de objeto de formulario
barraherramienta = true;

Ext.onReady(function (){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	var fromFechas = new Ext.FormPanel({
		width: 520,
		height: 190,
		style: 'position:absolute;left:30px;top:15px',
		autoScroll: false,
		items: [{
			xtype:"fieldset", 
    		title:'Intervalo de Fechas',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 520,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:60px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Desde",
						id: 'fecordcomdes',
						allowBlank:true,
						width:120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{	
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:280px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Hasta",
						id: 'fecordcomhas',
						allowBlank:true,
						width:120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			}]
		}]
	})
	
    //-------------------------------------------------------------------------------------------------------------------------	

	var fromOrdenado = new Ext.FormPanel({
		width: 520,
		height: 190,
		style: 'position:absolute;left:30px;top:85px',
		autoScroll: false,
		items: [{
			xtype:"fieldset", 
    		title:'Ordenado por',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 520,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:50px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						fieldLabel: "",
						labelSeparator :'',
						columns: [200,200],
						id:"ordenado",
						binding:true,
						items: [
						        {boxLabel: 'Nro. Orden de Compra', name: 'tipo_articulo',inputValue: '0',checked:true},
						        {boxLabel: 'Fecha de Cierre', name: 'tipo_articulo', inputValue: '1'}
						        ],
						handler: function(){
						}
					}]
				}]
			}]
		}]
	})

    //-------------------------------------------------------------------------------------------------------------------------	
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(650/2));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteCierreServicios = new Ext.FormPanel({
		applyTo: 'formReporteCierreServicios',
		width: 600,
		height: 200,
		title: "<H1 align='center'>Reporte de Cierre de Ordenes de Servicios</H1>",
		frame: true,
		autoScroll: false, 
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;',
		items: [fromFechas,fromOrdenado]
	});
	
	fromReporteCierreServicios.doLayout();

});	
	
	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteCierreServicios);
	}
	
	function irNuevo(){
		
	}
	
	function irGuardar(){
		
	}
	
	function irBuscar(){
		
	}
	
	function irEliminar(){
		
	}
	
	function irAnular(){
		
	}
	
	function irProcesar(){
		
	}
	
	function irImprimir(){
		
		var valido = true;
		if((Ext.getCmp('fecordcomdes').getValue()=="") && (Ext.getCmp('fecordcomhas').getValue()=="")){
			valido = false;
		    Ext.Msg.show({
				 title:'Mensaje',
				 msg: 'Debe completar el campo de Intervalo de fechas !!!',
				 buttons: Ext.Msg.OK,
				 icon: Ext.MessageBox.INFO
			});
		}
		if(((Ext.getCmp('fecordcomdes').getValue()!="") && (Ext.getCmp('fecordcomhas').getValue()=="")) || ((Ext.getCmp('fecordcomdes').getValue()=="") && (Ext.getCmp('fecordcomhas').getValue()!=""))){
		   valido = false;
		   Ext.Msg.show({
				title:'Mensaje',
				msg: 'Debe Completar el Rango de Busqueda por Fechas !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
		if(((Ext.getCmp('fecordcomdes').getValue())>(Ext.getCmp('fecordcomhas').getValue()))){
		   valido = false;
		   Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Fecha No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if(Ext.getCmp('ordenado').items.items[0].checked){
			var orden = Ext.getCmp('ordenado').items.items[0].inputValue;
		}
		if(Ext.getCmp('ordenado').items.items[1].checked){
			var orden = Ext.getCmp('ordenado').items.items[1].inputValue;
		}
		if(valido){
			var JSONObject = {
					'fecordcomdes' : Ext.getCmp('fecordcomdes').getValue().format('d-m-Y'),
				    'fecordcomhas' : Ext.getCmp('fecordcomhas').getValue().format('d-m-Y'),
				    'orden'        : orden
			}
			
			var ObjSon = JSON.stringify(JSONObject);
			window.open("reporte/sigesp_soc_rpp_cierre_servicios.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
	}
	
	function irDescargar(){
		
	}
	
	function MostrarTipo(valor){
		if(valor=='B'){
			return 'Bienes';
		}
		else if(valor=='S'){
			return 'Servicios';
		}
	}

