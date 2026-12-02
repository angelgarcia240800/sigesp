Ext.onReady(function(){
	Ext.QuickTips.init();
	
	// Menú Configuracion
	var menuconfiguracion = new Ext.menu.Menu({
			id: 'conMenu',
		});
	
	//Configuracion Niveles
	var itemConfiguracionNiveles = new  Ext.menu.Item({
		text: 'Configuraci&#243;n de niveles',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_configuracionniveles.php'
	});
	menuconfiguracion.addItem(itemConfiguracionNiveles);
	
	//Configuracion Plan Cuentas
	var itemPlanCuentas = new  Ext.menu.Item({
		text: 'Plan de Cuentas',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_plancuenta.php'
	});
	menuconfiguracion.addItem(itemPlanCuentas);
	
	//Configuracion Tasa de Inflacion
	var itemTasainf = new  Ext.menu.Item({
		text:'Tasa de Inflaci&#243;n',
		iconCls:'blist',  
		href:'sigesp_vis_sfp_configuraciontasa.php'
	});
	menuconfiguracion.addItem(itemTasainf);
	
	var itemProducto = new  Ext.menu.Item({
		text:'Configuraci&#243;n Articulo - UNSPSC',
		iconCls:'blist',  
		href:'sigesp_vis_sfp_productounspsc.php'
	});
	menuconfiguracion.addItem(itemProducto);
	
	var itemServicio = new  Ext.menu.Item({
		text:'Configuraci&#243;n Servicio - UNSPSC',
		iconCls:'blist',  
		href:'sigesp_vis_sfp_serviciounspsc.php'
	});
	menuconfiguracion.addItem(itemServicio);
	
	/*/Transferencia de Datos(OJO IMPLEMENTAR...)
	var itemtransdatos = new  Ext.menu.Item({
		text: 'Transferencia de Datos',
		iconCls: 'blist',  
		href: ''
	});
	menuconfiguracion.addItem(itemtransdatos);*/ 
	
			
	//Menú Definiciones
	var menudefiniciones = new Ext.menu.Menu({
		id: 'mainMenu',
	});
	
	//Definición Estructura del Plan
	var itemDefPlan = new  Ext.menu.Item({
		text: 'Estructura del Plan',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_configuracionplan.php'
	});
	menudefiniciones.addItem(itemDefPlan); 
	
	//Definición Estructura Presupuestaria
	var itemDefEst = new  Ext.menu.Item({
		text: 'Estructura Presupuestaria',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_estructurapresupuestaria.php'
	});
	menudefiniciones.addItem(itemDefEst); 
	
	//Definición Estructura Administrativa
	var itemEstAdmin = new  Ext.menu.Item({
		text: 'Estructura Administrativa',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_estructuraadministrativa.php'
	});
	menudefiniciones.addItem(itemEstAdmin); 
	
	//Definición Ubicación Geográfica
	var itemUbiGeo = new  Ext.menu.Item({
		text: 'Ubicaci&#243;n Geogr&#225;fica',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_ubicaciongeografica.php'
	});
	menudefiniciones.addItem(itemUbiGeo);
	
	//Integración de Estructuras
	var integracion = new  Ext.menu.Item({
		text: 'Integraci&#243;n de Estructuras',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_integracion.php'
	});
	menudefiniciones.addItem(integracion); 		
	
	//INDICADORES 
	var submenuIndicador = new Ext.menu.Menu({
			id: 'indicadorMenu',
	});
	
	//INDICADORES - Unidad de Medida
	var itemUnidadMedida = new  Ext.menu.Item({
		text: 'Unidad de Medida',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_unidadmedida.php'
	});
	submenuIndicador.addItem(itemUnidadMedida); 
	
	//INDICADORES - Meta
	var itemmeta  = new  Ext.menu.Item({
		text: 'Metas',
		iconCls: 'blist',  
   		href: 'sigesp_vis_sfp_meta.php'
	});
	submenuIndicador.addItem(itemmeta); 
	
	//INDICADORES - Tipo Indicador
	var itemtipoindi  = new  Ext.menu.Item({
		text: 'Tipo de Indicador',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_tipoindicador.php'
	});
	submenuIndicador.addItem(itemtipoindi); 
	
	//INDICADORES - Indicador de Gestion
	var Indicador  = new  Ext.menu.Item({
		text: 'Indicador de Gesti&oacute;n',
		iconCls: 'blist',  
   		href: 'sigesp_vis_sfp_indicador.php'
	});
	submenuIndicador.addItem(Indicador); 
	
	//Agregando Submenu Indicadores al Menu Definiciones
	menudefiniciones.add({
		text: 'Indicadores de gesti&oacute;n',
		iconCls: 'bmenu',  
		menu:submenuIndicador
	});
	
	// Menú para Regresar al Menu Principal
	var menuvolver = new Ext.menu.Menu({
		id: 'mainMenu'
	});
	
	// Opción del Menu de Volver a Modulos
	var itemmenumodulo = new  Ext.menu.Item({
		text: 'Modulos',
		id:'modulos',
   		iconCls: 'blist',  
		handler: irMenuPrincipal
	});
	
	// Opción del Menu de Volver a Menu Principal
	var itemmenuprincipal = new  Ext.menu.Item({
		text: 'Menu Principal',
   		iconCls: 'blist',  
		id:'menuprin',
		handler: irMenuPrincipal
	});
			
	menuvolver.addItem(itemmenuprincipal); 
	menuvolver.addItem(itemmenumodulo); 
	
	//Menú de Procesos
	var menuprocesos = new Ext.menu.Menu({
		id: 'procMenu',
	});
	
	// Programacion de Recursos
	var iteninteproPlan = new  Ext.menu.Item({
		text: 'Programaci&oacute;n de Recursos',
   		iconCls: 'blist',  
   		href: 'sigesp_vis_sfp_formulacioningreso.php'
	});
	menuprocesos.addItem(iteninteproPlan); 
	
	//Programacion de Gastos y Aplicaciones
	var itenintepro = new  Ext.menu.Item({
		text: 'Programaci&oacute;n de Gastos y Aplicaciones',
        iconCls: 'blist',  
        href: 'sigesp_vis_sfp_formulaciongasto.php'
	});
	menuprocesos.addItem(itenintepro); 
	
	//Programacion de Compras
	var itenprogcompra = new  Ext.menu.Item({
		text: 'Programaci&oacute;n de Compras',
   		iconCls: 'blist',  
   		href: 'sigesp_vis_sfp_programacioncompras.php'
	});
	menuprocesos.addItem(itenprogcompra);
	
	//Carga de Saldos del Balance General
	var cargabalance = new  Ext.menu.Item({
		text: 'Carga de Saldos del Balance General',
        iconCls: 'blist',  
        href: 'sigesp_vis_sfp_cargasaldocontable.php'
	});
	menuprocesos.addItem(cargabalance); 
	
	//Carga de saldos
	var cargasaldos = new  Ext.menu.Item({
		text: 'Carga de montos de a&#241;o real y &#250;ltimo estimado ',
        iconCls: 'blist',  
        href: 'sigesp_vis_sfp_cargasaldoanteriores.php'
	});
	menuprocesos.addItem(cargasaldos); 
	
	//Menu de Reportes
	var menureportes = new Ext.menu.Menu({
			id: 'mainMenu',
	});
	
	// Reportes Formatos del Instructivo
	var repforminstructivo = new  Ext.menu.Item({
		text: 'Formatos del Instructivo',
		iconCls: 'blist',  
		href: 'sigesp_vis_sfp_reporte.php'
	});
	menureportes.addItem(repforminstructivo); 
	
	// Reportes POA
	var repdesplan = new  Ext.menu.Item({
		text: 'Formatos del POA',
   		iconCls: 'blist',  
   		href: 'sigesp_vis_sfp_reportepoa.php'
	});
	menureportes.addItem(repdesplan); 
		
		
	// Tool Bar que va a obtener las Opciones de Menu
	var barraherramientas = new Ext.Toolbar();
	barraherramientas.render('menu_principal');
    barraherramientas.add(
	{
        text:'Definiciones',
        iconCls: 'bmenu',  
        menu: menudefiniciones  
    },'-',
    {
        text:'Procesos',
        iconCls: 'bmenu',  
        menu: menuprocesos  
    },'-',
    {
        text:'Reportes',
        iconCls: 'bmenu', 
        menu: menureportes 
    },'-',
	{
        text:'Configuraci&#243;n',
        iconCls: 'bmenu',  
        menu: menuconfiguracion 
    },'-',
    {
        text:'Volver',
        iconCls: 'bmenu',  
        menu: menuvolver  
    });

	// Función para ejecutar en la opción de Menú de Menu Principal
	function irMenuPrincipal(item){
		switch(item.getId()){
			case 'modulos':	
				parent.location.href="../../escritorio.html";
				break;
			
			case 'menuprin':	
				parent.location.href="sigesp_vis_sfp_principal.html";
				break;
			
			case 'menuemp':
				location.href='sigesp_windowblank.php';
				break;	
		}
	}
});