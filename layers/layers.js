var wms_layers = [];

var format_data_0 = new ol.format.GeoJSON();
var features_data_0 = format_data_0.readFeatures(json_data_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_data_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_data_0.addFeatures(features_data_0);
var lyr_data_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_data_0, 
                style: style_data_0,
                popuplayertitle: 'data',
                interactive: true,
                title: '<img src="styles/legend/data_0.png" /> data'
            });
var format_koordinat_1 = new ol.format.GeoJSON();
var features_koordinat_1 = format_koordinat_1.readFeatures(json_koordinat_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_koordinat_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_koordinat_1.addFeatures(features_koordinat_1);
var lyr_koordinat_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_koordinat_1, 
                style: style_koordinat_1,
                popuplayertitle: 'koordinat',
                interactive: true,
                title: '<img src="styles/legend/koordinat_1.png" /> koordinat'
            });
var format_DesaIndonesia_2 = new ol.format.GeoJSON();
var features_DesaIndonesia_2 = format_DesaIndonesia_2.readFeatures(json_DesaIndonesia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_2.addFeatures(features_DesaIndonesia_2);
var lyr_DesaIndonesia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_2, 
                style: style_DesaIndonesia_2,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_2.png" /> Desa Indonesia'
            });
var format_jalan_3 = new ol.format.GeoJSON();
var features_jalan_3 = format_jalan_3.readFeatures(json_jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_3.addFeatures(features_jalan_3);
var lyr_jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_3, 
                style: style_jalan_3,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_3.png" /> jalan'
            });

lyr_data_0.setVisible(true);lyr_koordinat_1.setVisible(true);lyr_DesaIndonesia_2.setVisible(true);lyr_jalan_3.setVisible(true);
var layersList = [lyr_data_0,lyr_koordinat_1,lyr_DesaIndonesia_2,lyr_jalan_3];
lyr_data_0.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_koordinat_1.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_DesaIndonesia_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalan_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_data_0.set('fieldImages', {'NO': 'Range', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': '', 'KET': 'TextEdit', 'foto': '', });
lyr_koordinat_1.set('fieldImages', {'NO': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'KET': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalan_3.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_data_0.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_koordinat_1.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_DesaIndonesia_2.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalan_3.set('fieldLabels', {'id': 'no label', 'nama': 'no label', });
lyr_jalan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});