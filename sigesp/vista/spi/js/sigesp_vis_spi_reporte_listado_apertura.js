/**
 * 
 */
var fromReporteListadoApertura = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	
	//-------------------------------------------------------------------------------------
	
	//Creando el campo de cuenta spi
	var reCuentaSPI = Ext.data.Record.create([
		{name: 'spi_cuenta'}, //campo obligatorio                             
		{name: 'denominacion'}, //campo obligatorio
		{name: 'status'}
	]);
		
	//componente catalogo de cuenta spi
	comcampocatcuentaspidesde = new com.sigesp.vista.comCatalogoCuentaSPI({
		idComponente:'spides',
		anchofieldset: 900,
		validarCuenta:true,
		valorStatus: '',
		reCatalogo: reCuentaSPI,
		rutacontrolador:'../../controlador/spi/sigesp_ctr_spi_catcuentaspi.php',
		parametros: "ObjSon={'operacion': 'catalogo'",
		posicion:'position:absolute;left:25px;top:10px', 
		tittxt:'Cuenta ',
		idtxt:'cuenta_spides',
		campovalue:'spi_cuenta',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'deno_cuentades',
		labelvalue:'',
		anchocoletiqueta:0.35, 
		anchoetiqueta:0,
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		numFiltroNoVacio: 1
	});
	
	//componente catalogo de cuenta spi
	comcampocatcuentaspihasta = new com.sigesp.vista.comCatalogoCuentaSPI({
		idComponente:'spihas',
		anchofieldset: 900,
		validarCuenta:true,
		valorStatus: '',
		reCatalogo: reCuentaSPI,
		rutacontrolador:'../../controlador/spi/sigesp_ctr_spi_catcuentaspi.php',
		parametros: "ObjSon={'operacion': 'catalogo'",
		posicion:'position:absolute;left:270px;top:10px', 
		tittxt:'Cuenta ',
		idtxt:'cuenta_spihas',
		campovalue:'spi_cuenta',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'deno_cuentahas',
		labelvalue:'',
		anchocoletiqueta:0.35, 
		anchoetiqueta:0,
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		numFiltroNoVacio: 1
	});
	
	//--------------------------------------------------------------------------------------------
	
	//formulario de las cuentas
	var	fromCuentas = new Ext.form.FieldSet({
			title:'Intervalo de Cuentas',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 70,
			items:[comcampocatcuentaspidesde.fieldsetCatalogo,
			       comcampocatcuentaspihasta.fieldsetCatalogo]
	})
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(340)); //375
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteListadoApertura = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 125,
		title: "<H1 align='center'>Listado Aperturas de Cuentas</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromCuentas]
		});	    
		fromReporteListadoApertura.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	//funcion que imprime los reportes
	function irImprimir()
	{
		var cuentades = Ext.getCmp('cuenta_spides').getValue();
		var cuentahas = Ext.getCmp('cuenta_spihas').getValue();
		var valido = true;
		if(cuentades=='' && cuentahas!='' || cuentades!='' && cuentahas==''){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Cuentas no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(cuentades>cuentahas){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Cuentas no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(valido){
			pagina="reportes/sigesp_spi_rpp_listado_apertura.php?txtcuentades="+cuentades+"&txtcuentahas="+cuentahas+"&tiporeporte="+"0";
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=700,resizable=yes,location=no");
		}
	}
