Ext.onReady(function(){
	Ext.QuickTips.init();
	
	//Menu definiciones
	var menudefiniciones = new Ext.menu.Menu({
		id: 'mainMenu',
	});
	
	var itemDefPlan = new  Ext.menu.Item({
		text: 'Definici&#243;n de Empresa',
		id:'2',
        iconCls: 'blist',  
        href: 'sigesp_vis_sfp_empresa.php'
	});
			
	var itenPlanGen = new  Ext.menu.Item({
		text: 'Definicion de Cuentas Integradas',
		id:'3',
        iconCls: 'blist',  
        href: 'sigesp_vis_sfp_cuentaintegrada.php'
	});
				
	menudefiniciones.addItem(itemDefPlan); 
	menudefiniciones.addItem(itenPlanGen); 
	
	
	
	//Menu procesos	
	var menuprocesos = new Ext.menu.Menu({
		id: 'procMenu',
	});
	
	var iteninteproPlan = new  Ext.menu.Item({
		text: 'Formulación de Presupuesto',
        iconCls: 'blist',  
        id:'48',
        href: 'sigesp_vis_sfp_formulacion.php'
	});
	
	menuprocesos.addItem(iteninteproPlan); 


	// Menú para Regresar al Menu Principal
	var menuvolver = new Ext.menu.Menu({
		id: 'mainMenu'
	});
		
	var itemmenuprincipal = new  Ext.menu.Item({
		text: 'Ir a Modulos',
		id:'modulos',
        iconCls: 'blist',  
		handler: irModulos,
		href: '../../escritorio.html'
	});
		
	menuvolver.addItem(itemmenuprincipal); 
		
	// Tool Bar que va a obtener las Opciones de Menu
	var barraherramientas = new Ext.Toolbar();
	barraherramientas.render('menu_principal');
	barraherramientas.add({
			text:'Definiciones',
			iconCls: 'bmenu',  
			menu: menudefiniciones
        }
	    ,'-',
	    {
            text:'Procesos',
            iconCls: 'bmenu',  // <-- icon
            menu: menuprocesos  // assign menu by instance
        }
	    ,'-',
		{
            text:'Volver',
            iconCls: 'bmenu',  // <-- icon
            menu: menuvolver  // assign menu by instance
        }
	);

	// Función para ejecutar en la opción de Menú de Menu Principal
	function irModulos(){
		parent.location.href="../../escritorio.html";
	}
});