var wms_layers = [];

var format_RIOCAUAMERIOBRANCO_0 = new ol.format.GeoJSON();
var features_RIOCAUAMERIOBRANCO_0 = format_RIOCAUAMERIOBRANCO_0.readFeatures(json_RIOCAUAMERIOBRANCO_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RIOCAUAMERIOBRANCO_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIOCAUAMERIOBRANCO_0.addFeatures(features_RIOCAUAMERIOBRANCO_0);
var lyr_RIOCAUAMERIOBRANCO_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIOCAUAMERIOBRANCO_0, 
                style: style_RIOCAUAMERIOBRANCO_0,
                popuplayertitle: 'RIO CAUAME-RIO BRANCO',
                interactive: true,
                title: '<img src="styles/legend/RIOCAUAMERIOBRANCO_0.png" /> RIO CAUAME-RIO BRANCO'
            });
var format_ZONASADMVC_1 = new ol.format.GeoJSON();
var features_ZONASADMVC_1 = format_ZONASADMVC_1.readFeatures(json_ZONASADMVC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZONASADMVC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONASADMVC_1.addFeatures(features_ZONASADMVC_1);
var lyr_ZONASADMVC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONASADMVC_1, 
                style: style_ZONASADMVC_1,
                popuplayertitle: 'ZONAS ADM VC',
                interactive: true,
    title: 'ZONAS ADM VC<br />\
    <img src="styles/legend/ZONASADMVC_1_0.png" /> Centro<br />\
    <img src="styles/legend/ZONASADMVC_1_1.png" /> Leste<br />\
    <img src="styles/legend/ZONASADMVC_1_2.png" /> Norte<br />\
    <img src="styles/legend/ZONASADMVC_1_3.png" /> Oeste<br />\
    <img src="styles/legend/ZONASADMVC_1_4.png" /> Sul<br />\
    <img src="styles/legend/ZONASADMVC_1_5.png" /> <br />' });
var format_AmostrasAluguel2026pt_2 = new ol.format.GeoJSON();
var features_AmostrasAluguel2026pt_2 = format_AmostrasAluguel2026pt_2.readFeatures(json_AmostrasAluguel2026pt_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AmostrasAluguel2026pt_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AmostrasAluguel2026pt_2.addFeatures(features_AmostrasAluguel2026pt_2);
var lyr_AmostrasAluguel2026pt_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AmostrasAluguel2026pt_2, 
                style: style_AmostrasAluguel2026pt_2,
                popuplayertitle: 'Amostras Aluguel 2026 pt',
                interactive: true,
    title: 'Amostras Aluguel 2026 pt<br />\
    <img src="styles/legend/AmostrasAluguel2026pt_2_0.png" /> 1000 - 7800<br />\
    <img src="styles/legend/AmostrasAluguel2026pt_2_1.png" /> 7800 - 14600<br />\
    <img src="styles/legend/AmostrasAluguel2026pt_2_2.png" /> 14600 - 21400<br />\
    <img src="styles/legend/AmostrasAluguel2026pt_2_3.png" /> 21400 - 28200<br />\
    <img src="styles/legend/AmostrasAluguel2026pt_2_4.png" /> 28200 - 35000<br />' });
var format_CorreiosSede_3 = new ol.format.GeoJSON();
var features_CorreiosSede_3 = format_CorreiosSede_3.readFeatures(json_CorreiosSede_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CorreiosSede_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CorreiosSede_3.addFeatures(features_CorreiosSede_3);
var lyr_CorreiosSede_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CorreiosSede_3, 
                style: style_CorreiosSede_3,
                popuplayertitle: 'Correios Sede',
                interactive: true,
                title: '<img src="styles/legend/CorreiosSede_3.png" /> Correios Sede'
            });
var group_group2 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'group2'});

lyr_RIOCAUAMERIOBRANCO_0.setVisible(true);lyr_ZONASADMVC_1.setVisible(true);lyr_AmostrasAluguel2026pt_2.setVisible(true);lyr_CorreiosSede_3.setVisible(true);
var layersList = [lyr_RIOCAUAMERIOBRANCO_0,lyr_ZONASADMVC_1,lyr_AmostrasAluguel2026pt_2,lyr_CorreiosSede_3];
lyr_RIOCAUAMERIOBRANCO_0.set('fieldAliases', {'Nome': 'Nome', 'rótulo': 'rótulo', });
lyr_ZONASADMVC_1.set('fieldAliases', {'Nome + Hab': 'Nome + Hab', 'ID': 'ID', 'Area': 'Area', 'CRAS': 'CRAS', 'Macro Áre': 'Macro Áre', 'Status': 'Status', 'Datas': 'Datas', 'Praca': 'Praca', 'Zona': 'Zona', 'Zoneamento': 'Zoneamento', 'hab 2010': 'hab 2010', 'Pop_Resid': 'Pop_Resid', 'Pop_Masc': 'Pop_Masc', 'Pop_Femin': 'Pop_Femin', 'Índ_Envel': 'Índ_Envel', 'Médi_Mora': 'Médi_Mora', 'Pop_0_4 an': 'Pop_0_4 an', 'Porcent_1': 'Porcent_1', 'Pop_0_14an': 'Pop_0_14an', 'Porcent_2': 'Porcent_2', 'Pop15_64an': 'Pop15_64an', 'Porcent_3': 'Porcent_3', 'Pop_65anos': 'Pop_65anos', 'Porcent_4': 'Porcent_4', 'Camp Aedes': 'Camp Aedes', 'Are Pesqui': 'Are Pesqui', 'AREAS': 'AREAS', 'Bairro Nam': 'Bairro Nam', 'Area TRT': 'Area TRT', });
lyr_AmostrasAluguel2026pt_2.set('fieldAliases', {' Área': ' Área', ' Vlr Alugu': ' Vlr Alugu', 'Qualidade': 'Qualidade', 'Endereço': 'Endereço', 'Bairro': 'Bairro', 'telefone': 'telefone', 'Pessoas Co': 'Pessoas Co', 'ID_': 'ID_', 'Situação': 'Situação', 'Nível Pre': 'Nível Pre', });
lyr_CorreiosSede_3.set('fieldAliases', {'id': 'id', 'id_': 'id_', });
lyr_RIOCAUAMERIOBRANCO_0.set('fieldImages', {'Nome': '', 'rótulo': '', });
lyr_ZONASADMVC_1.set('fieldImages', {'Nome + Hab': 'TextEdit', 'ID': 'TextEdit', 'Area': 'TextEdit', 'CRAS': 'TextEdit', 'Macro Áre': 'TextEdit', 'Status': 'TextEdit', 'Datas': 'TextEdit', 'Praca': 'TextEdit', 'Zona': 'TextEdit', 'Zoneamento': 'TextEdit', 'hab 2010': 'TextEdit', 'Pop_Resid': 'TextEdit', 'Pop_Masc': 'TextEdit', 'Pop_Femin': 'TextEdit', 'Índ_Envel': 'TextEdit', 'Médi_Mora': 'TextEdit', 'Pop_0_4 an': 'TextEdit', 'Porcent_1': 'TextEdit', 'Pop_0_14an': 'TextEdit', 'Porcent_2': 'TextEdit', 'Pop15_64an': 'TextEdit', 'Porcent_3': 'TextEdit', 'Pop_65anos': 'TextEdit', 'Porcent_4': 'TextEdit', 'Camp Aedes': 'TextEdit', 'Are Pesqui': 'TextEdit', 'AREAS': 'TextEdit', 'Bairro Nam': 'TextEdit', 'Area TRT': 'TextEdit', });
lyr_AmostrasAluguel2026pt_2.set('fieldImages', {' Área': 'TextEdit', ' Vlr Alugu': 'TextEdit', 'Qualidade': 'TextEdit', 'Endereço': 'TextEdit', 'Bairro': 'TextEdit', 'telefone': 'TextEdit', 'Pessoas Co': 'TextEdit', 'ID_': 'TextEdit', 'Situação': 'TextEdit', 'Nível Pre': 'TextEdit', });
lyr_CorreiosSede_3.set('fieldImages', {'id': '', 'id_': '', });
lyr_RIOCAUAMERIOBRANCO_0.set('fieldLabels', {'Nome': 'inline label - visible with data', 'rótulo': 'inline label - visible with data', });
lyr_ZONASADMVC_1.set('fieldLabels', {'Nome + Hab': 'inline label - visible with data', 'ID': 'inline label - visible with data', 'Area': 'inline label - visible with data', 'CRAS': 'inline label - visible with data', 'Macro Áre': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Datas': 'inline label - visible with data', 'Praca': 'inline label - visible with data', 'Zona': 'inline label - visible with data', 'Zoneamento': 'inline label - visible with data', 'hab 2010': 'inline label - visible with data', 'Pop_Resid': 'inline label - visible with data', 'Pop_Masc': 'inline label - visible with data', 'Pop_Femin': 'inline label - visible with data', 'Índ_Envel': 'inline label - visible with data', 'Médi_Mora': 'inline label - visible with data', 'Pop_0_4 an': 'inline label - visible with data', 'Porcent_1': 'inline label - visible with data', 'Pop_0_14an': 'inline label - visible with data', 'Porcent_2': 'inline label - visible with data', 'Pop15_64an': 'inline label - visible with data', 'Porcent_3': 'inline label - visible with data', 'Pop_65anos': 'inline label - visible with data', 'Porcent_4': 'inline label - visible with data', 'Camp Aedes': 'inline label - visible with data', 'Are Pesqui': 'inline label - visible with data', 'AREAS': 'inline label - visible with data', 'Bairro Nam': 'inline label - visible with data', 'Area TRT': 'inline label - visible with data', });
lyr_AmostrasAluguel2026pt_2.set('fieldLabels', {' Área': 'inline label - visible with data', ' Vlr Alugu': 'inline label - visible with data', 'Qualidade': 'inline label - visible with data', 'Endereço': 'inline label - visible with data', 'Bairro': 'inline label - visible with data', 'telefone': 'inline label - visible with data', 'Pessoas Co': 'inline label - visible with data', 'ID_': 'inline label - visible with data', 'Situação': 'inline label - visible with data', 'Nível Pre': 'inline label - visible with data', });
lyr_CorreiosSede_3.set('fieldLabels', {'id': 'inline label - visible with data', 'id_': 'inline label - visible with data', });
lyr_CorreiosSede_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});