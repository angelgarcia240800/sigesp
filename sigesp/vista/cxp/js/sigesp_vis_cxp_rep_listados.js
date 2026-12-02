/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//--------------------------------------------------------------------------------------------
	
	var	fromArtSer = new Ext.FormPanel({
		width: 550,
		height: 80, //110
		title: '',
		style: 'position:absolute;left:60px;top:448px', 
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
    		title:'',
    		//style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 80,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [80,100,100],
						id:"tipart",
						items: [
					        {boxLabel: 'Deducciones', name: 'tipo',inputValue: 'T', checked:true, listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
					        }},
					        {boxLabel: 'Otros Créditos', name: 'tipo', inputValue: 'A',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}},
					        {boxLabel: 'Tipos de Documentos', name: 'tipo', inputValue: 'S',listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			}]
		},{
			xtype:"fieldset", 
    		title:'Ordenar Por:',
    		//style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 80,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [80,100],
						id:"tipo",
						items: [
					        {boxLabel: 'Código', name: 'tipo',inputValue: '1', checked:true, listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
					        }},
					        {boxLabel: 'Denominación', name: 'tipo', inputValue: '2',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			}]
		}]
	})

	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:500, //700
		height: 170,
		title: "<H1 align='center'>Listado de Deducciones/Otros Créditos/Tipos de Documentos</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [{
			xtype:"fieldset", 
    		title:'',
    		style: 'position:absolute;left:5px;top:5px',
    		border:true,
    		width: 470,
    		cls :'fondo',
    		height: 50,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:5px;top:7px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [120,120,140],
						id:"tiprep",
						items: [
					        {boxLabel: 'Deducciones', name: 'tipo',inputValue: 'D', checked:true, listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
					        }},
					        {boxLabel: 'Otros Créditos', name: 'tipo', inputValue: 'O',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}},
					        {boxLabel: 'Tipos de Documentos', name: 'tipo', inputValue: 'T',listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			}]
		},{
			xtype:"fieldset", 
    		title:'Ordenado Por',
    		style: 'position:absolute;left:5px;top:60px',
    		border:true,
    		width: 470,
    		cls :'fondo',
    		height: 50,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:65px;top:7px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [130,130],
						id:"tipo",
						items: [
					        {boxLabel: 'Código', name: 'tipo',inputValue: 'T', checked:true, listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
					        }},
					        {boxLabel: 'Denominación', name: 'tipo', inputValue: 'A',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			}]
		}]
	});	
	formularioListados.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteOrdenCompra);
		gridOrdCom.store.removeAll();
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
		var reporte='';
		var orden=''; 
		if (Ext.getCmp('tiprep').items.items[0].checked){
			reporte='sigesp_cxp_rpp_deducciones.php';
		}
		if(Ext.getCmp('tiprep').items.items[1].checked){
			reporte='sigesp_cxp_rpp_creditos.php';
		}
		if(Ext.getCmp('tiprep').items.items[2].checked){
			reporte='sigesp_cxp_rpp_documentos.php';
		}
		if (Ext.getCmp('tipo').items.items[0].checked){
			orden='codigo';
		}
		if(Ext.getCmp('tipo').items.items[1].checked){
			orden='denominacion';
		}
		var JSONObject = 
		{
			'orden' : orden,
			'tiporeporte' : '0'
		}
		var ObjSon = JSON.stringify(JSONObject);    
		window.open("reportes/"+reporte+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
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
	
	
	
	