/**
 * @author gerco
 */
 
var dsTramite=null;
Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	Ext.QuickTips.init();				
		
    	//definicion de opciones del menu procesos
    	var menu_procesos = new Ext.menu.Menu(
		{
			id: 'mainMenu'
		});
		
		var registro = new  Ext.menu.Item(
		{
			text: 'Registrar Tramite',
			id:'registro',
           	iconCls: 'menuicono',
           	href:'sigesp_vis_sst_registrotramite.php'
		});
		
		var asignacion = new  Ext.menu.Item(
		{
			text: 'Asignar Tramite',
			id:'asignacion',
		   	iconCls: 'menuicono',
		   	href: 'sigesp_vis_sst_asignaciontramite.php'
		});
		
		var recepcion = new  Ext.menu.Item(
		{
			text: 'Registrar Recepci&#243;n',
			id:'recepcion',
		   	iconCls: 'menuicono',
		   	href: 'sigesp_vis_sst_recibirtramite.php'
		});
			
		var cierre = new  Ext.menu.Item(
		{
			text: 'Cerrar Tramite',
			id:'cerrar',
           	iconCls: 'menuicono',
           	href: 'sigesp_vis_sst_cerrartramite.php'
		});
		 
		var reverso = new  Ext.menu.Item(
		{
			text: 'Reversar Operaci&#243;n',
			id:'reversar',
           	iconCls: 'menuicono',
           	href: 'sigesp_vis_sst_reversaroperacion.php'
		});
		
		
		//Opciones del menu procesos
		menu_procesos.addItem(registro);
		menu_procesos.addItem(recepcion); 
		menu_procesos.addItem(asignacion);
		menu_procesos.addItem(cierre);
		menu_procesos.addItem(reverso);
		
		
		
		// Menu reportes
		var menu_reportes = new Ext.menu.Menu(
		{
			id: 'menu_modulos'
		});	
		
		var consulta = new  Ext.menu.Item(
		{
			text: 'Consultar Estado Tramite',
			id:'consulta',
           	iconCls: 'menuicono',
           	href:'sigesp_vis_sst_consultaestadotramite.php'
		});
		
		//Opciones del menu procesos
		menu_reportes.addItem(consulta);
		
		// Menu para devolverse al index Principal
		var menu_principal = new Ext.menu.Menu(
		{
			id: 'menu_principal'
		});
		
		var menu_index_modulos = new  Ext.menu.Item({
			text: 'Volver',
	   		iconCls: 'menuicono',
	   		hrefTarget: '_parent',
			href:'../../escritorio.html'
		});
		
		menu_principal.addItem(menu_index_modulos);
		
		
		// Tool Bar que va a obtener las Opciones de Menu
		
		var barramenu = new Ext.Toolbar();
		barramenu.render('menu_principal');
	    barramenu.add(
			{
	            text:'Procesos',
	            iconCls: 'menuitem',  // <-- icon
	            menu: menu_procesos// assign menu by instance
	        },'-',
	        {
	            text:'Reportes',
	            iconCls: 'menuitem',  // <-- icon
	            menu: menu_reportes  // assign menu by instance
	        },'-',
	        {
				text:'Menu Principal',
				iconCls: 'menuitem',  // <-- icon
				menu: menu_principal
			}
		);
		
		//creando datastore y columnmodel para el catalogo de unidades ejecutoras
		var registro_tramite = Ext.data.Record.create([
						{name: 'numtramite'},
						{name: 'coddocenv'},
						{name: 'tipdocenv'},
						{name: 'fecenv'},
						{name: 'estrec'}
				]);
	
		dsTramite = new Ext.data.GroupingStore({
						groupField: 'estrec',
						sortInfo:{field: 'numtramite', direction: "ASC"},
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},registro_tramite)
				});
		
		function getEstado(estado){
			switch(estado){
				case "S":
				 return "En Proceso";
				 break;
				case "N":
				 return "Por Procesar";
				 break;
			}
		}	
						
		var colmodTramite = new Ext.grid.ColumnModel([
          			{header: "Numero Tramite", width: 50, sortable: true,   dataIndex: 'numtramite'},
          			{header: "Documento", width: 50, sortable: true,   dataIndex: 'coddocenv'},
          			{header: "Tipo", width: 30, sortable: true,   dataIndex: 'tipdocenv'},
          			{header: "Fecha", width:30, sortable: true, dataIndex: 'fecenv',renderer:formatoFechaHoraGrid},
          			{header: "Estado", width:30, sortable: true, dataIndex: 'estrec',renderer:getEstado}
    			]);
		//fin creando datastore y columnmodel para el catalogo de unidades ejecutoras
		
		var gridtramites = new Ext.grid.GridPanel({
	 							title:'Asignaciones del usuario',
	 							width:700,
	 							height:300,
								ds: dsTramite,
								style:'position:absolute;left:5px;top:80px',
       							cm: colmodTramite,
       							stripeRows: true,
      							view: new Ext.grid.GroupingView({startCollapsed:true,forceFit: true,groupTextTpl: '{text} ({[values.rs.length]} {[values.rs.length > 1 ? "Items" : "Items"]})'})
						});
	
	//funcion para llenar el combo de tipo solicitud
	function getDataTramite(){
		var cadenaJson="{'operacion':'paneltramite'}";
		var parametros = 'ObjSon='+cadenaJson;
		Ext.Ajax.request({
			url : '../../controlador/sst/sigesp_ctr_sst_catalogosst.php',
			params : parametros,
			method: 'POST',
			success: function ( resultado, request)	{ 
				var datos = resultado.responseText;
				var objetotiposol = eval('(' + datos + ')');
				if(objetotiposol!=''){
					dsTramite.loadData(objetotiposol);
				}
			}
		})
	}
	//fin funcion para llenar el combo de tipo solicitud
	getDataTramite();	
		
		
		
		var Xpos = ((screen.width/2)-(930/2));
		var Ypos = 20;

	    /*var ventana_principal = new Ext.Panel({
                 autoScroll:true,
                 style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:'+Ypos+'px',
                 width:930,
				 height:525,
                 frame:true,
                 closable:false,
                 plain: false,
                 items:[gridtramites],
                 applyTo: 'menu_principal'
        });
	    ventana_principal.show();*/
	
	
	
	}
);