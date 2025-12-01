var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_wetlandindia22wetlandindia22_1 = new ol.format.GeoJSON();
var features_wetlandindia22wetlandindia22_1 = format_wetlandindia22wetlandindia22_1.readFeatures(json_wetlandindia22wetlandindia22_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_wetlandindia22wetlandindia22_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_wetlandindia22wetlandindia22_1.addFeatures(features_wetlandindia22wetlandindia22_1);
var lyr_wetlandindia22wetlandindia22_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_wetlandindia22wetlandindia22_1, 
                style: style_wetlandindia22wetlandindia22_1,
                popuplayertitle: 'wetland-india 2 2 - wetland-india 2 2',
                interactive: true,
                title: '<img src="styles/legend/wetlandindia22wetlandindia22_1.png" /> wetland-india 2 2 - wetland-india 2 2'
            });

lyr_OSMStandard_0.setVisible(true);lyr_wetlandindia22wetlandindia22_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_wetlandindia22wetlandindia22_1];
lyr_wetlandindia22wetlandindia22_1.set('fieldAliases', {'Ramsar Site No.': 'Ramsar Site No.', 'Site name': 'Site name', 'Region': 'Region', 'Country': 'Country', 'Area (ha)': 'Area (ha)', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_wetlandindia22wetlandindia22_1.set('fieldImages', {'Ramsar Site No.': 'TextEdit', 'Site name': 'TextEdit', 'Region': 'TextEdit', 'Country': 'TextEdit', 'Area (ha)': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_wetlandindia22wetlandindia22_1.set('fieldLabels', {'Ramsar Site No.': 'inline label - visible with data', 'Site name': 'inline label - visible with data', 'Region': 'inline label - visible with data', 'Country': 'inline label - visible with data', 'Area (ha)': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', });
lyr_wetlandindia22wetlandindia22_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});