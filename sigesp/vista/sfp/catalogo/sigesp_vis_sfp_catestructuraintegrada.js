function mostrarCatalagoEstructuraIntegrada(){
	
	/* Al seleccionar la estructura se debe cargar en la grid de articulos programados
	 * los articulos programados por cada estructura por tanto se añade esta funcion
	 * la cual se ejecuta al seleccionar la estructura.
	 */
	function buscarArticulosProgramados(codinte){
		var myJSONObject = {
				"oper" : 'obtenerArticuloProgramado',
				"codinte" : codinte
		};

		var ObjSon = JSON.stringify(myJSONObject);
		var paramArticulos = 'ObjSon=' + ObjSon;
		Ext.Ajax.request({
			url : rutaProgCompra,
			params : paramArticulos,
			method : 'POST',
			success : function(resultado, request) {
				var datos = resultado.responseText;
				if (datos != '') {
					var dataArticulo = eval('(' + datos + ')');
					if (dataArticulo.raiz != null && dataArticulo.raiz!="") {
						dsProgArticulo.loadData(dataArticulo);
					}
				}
			}
		}); 
	}
	//fin funcion buscar articulos
	
	
	//Peticion Ajax para buscar los datos de las estructuras
	var myJSONObject ={"oper": 'catalogoEstInt'};
	var ObjSon=JSON.stringify(myJSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : rutaProgCompra,
		params : parametros,
		method: 'POST',
		success: function ( resultado, request ){
			var datos = resultado.responseText;
			var myObject = eval('(' + datos + ')');
			if(myObject.raiz==null || myObject.raiz==''){
				var myObject={"raiz":[{"codigo":'',"descripcion":''}]};
			}
		
			var RecordDefEst = Ext.data.Record.create([
			      {name: 'codigo'},     
			      {name: 'descripcion'},
			      {name: 'codinte'}
			]);

           //Grid que muestra los datos de las estructuras
            var gridEst = new Ext.grid.GridPanel({
            	width:750,
            	height:300,
            	autoScroll:true,
            	border:true,
            	ds: new Ext.data.Store({
            		proxy: new Ext.data.MemoryProxy(myObject),
            		reader: new Ext.data.JsonReader({
            			root: 'raiz',                
            			id: "id"   
            		},
            		RecordDefEst),
            		data: myObject
            	}),
                cm: new Ext.grid.ColumnModel([
                        {header: "Código", width: 50, sortable: true,   dataIndex: 'codigo'},
                        {header: "Descripción", width: 70, sortable: true, dataIndex:'descripcion'},
			    ]),
			    viewConfig: {forceFit:true},
			    stripeRows: true
            });
            
            gridEst.on({
        		'celldblclick': {
        			fn: function() {
        				var dataEstructura = gridEst.getSelectionModel().getSelected();
                 		Ext.getCmp('codest').setValue(dataEstructura.get('codigo'));
                 		Ext.getCmp('denest').setValue(dataEstructura.get('descripcion'));
                 		Ext.getCmp('codinte').setValue(dataEstructura.get('codinte'));
                 		buscarArticulosProgramados(dataEstructura.get('codinte'));
                 		ventanaCatalogoEstructura.destroy();
					}
        		}
            });		  		  
		 			
			var ventanaCatalogoEstructura = new Ext.Window({
				title: 'Cat&aacute;logo de Estructuras Presupuestarias Integradas',
			    autoScroll:true,
	            width:800,
	            height:400,
	            modal: true,
	            plain: false,
	            items:[gridEst],//formulario de busqueda formBusqueda,
	            buttons: [{
	                     	text:'Aceptar',  
	                     	handler: function(){
	                     		var dataEstructura = gridEst.getSelectionModel().getSelected();
	                     		Ext.getCmp('codest').setValue(dataEstructura.get('codigo'));
	                     		Ext.getCmp('denest').setValue(dataEstructura.get('descripcion'));
	                     		Ext.getCmp('codinte').setValue(dataEstructura.get('codinte'));
	                     		buscarArticulosProgramados(dataEstructura.get('codinte'));
	                     		ventanaCatalogoEstructura.destroy();
	                     	}
	                    },{
	                    	text: 'Salir',
	                    	handler: function(){
	                    		ventanaCatalogoEstructura.destroy();
	                    	}
	                    }]
			});
            ventanaCatalogoEstructura.show();         
		},
		failure: function ( resultado, request) { 
                   Ext.MessageBox.alert('Error', resultado.responseText); 
		}
	});

};