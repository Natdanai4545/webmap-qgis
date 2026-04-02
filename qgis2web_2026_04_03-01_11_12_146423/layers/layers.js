var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Untitledlayer2Untitledlayer_1 = new ol.format.GeoJSON();
var features_Untitledlayer2Untitledlayer_1 = format_Untitledlayer2Untitledlayer_1.readFeatures(json_Untitledlayer2Untitledlayer_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Untitledlayer2Untitledlayer_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Untitledlayer2Untitledlayer_1.addFeatures(features_Untitledlayer2Untitledlayer_1);
var lyr_Untitledlayer2Untitledlayer_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Untitledlayer2Untitledlayer_1, 
                style: style_Untitledlayer2Untitledlayer_1,
                popuplayertitle: 'Untitled layer (2) — Untitled layer',
                interactive: true,
                title: 'Untitled layer (2) — Untitled layer'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Untitledlayer2Untitledlayer_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Untitledlayer2Untitledlayer_1];
lyr_Untitledlayer2Untitledlayer_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Untitledlayer2Untitledlayer_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Untitledlayer2Untitledlayer_1.set('fieldLabels', {'id': 'header label - always visible', 'Name': 'header label - always visible', 'description': 'header label - always visible', 'timestamp': 'header label - always visible', 'begin': 'header label - always visible', 'end': 'header label - always visible', 'altitudeMode': 'header label - always visible', 'tessellate': 'header label - always visible', 'extrude': 'header label - always visible', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Untitledlayer2Untitledlayer_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});