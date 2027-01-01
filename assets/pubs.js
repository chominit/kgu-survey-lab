/* 경기대학교 측량연구실 — 논문 데이터 및 렌더링 공용 스크립트
   index.html(통계 숫자) · publications.html(필터+목록+연도차트)에서 공용 사용 */

var publicationsData = [
  {y:2026, t:"Linear feature enhanced point cloud generation and extraction via photogrammetry and deep learning", a:"Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 30(11), 100715", doi:"https://doi.org/10.1016/j.kscej.2026.100715", cat:"intl"},
  {y:2026, t:"Optimal ground control point layout for UAV photogrammetry in high precision 3D mapping", a:"Jung Min Cho, Seungjin Jeong, <b>Byoungkil Lee</b>", j:"Measurement, 257, 118343", doi:"https://doi.org/10.1016/j.measurement.2025.118343", cat:"intl"},
  {y:2026, t:"LDA와 LLM 기반 하이브리드 텍스트 마이닝을 활용한 여성 건설근로자 사고 메커니즘 분석", a:"김인권, <b>이병길</b>, 김승욱", j:"한국산학기술학회논문지, 27(7), 955–965", doi:"https://doi.org/10.5762/KAIS.2026.27.7.955", cat:"dom", lang:"ko"},
  {y:2026, t:"관리자의 안전 장구 착용이 소규모 건설현장 근로자의 안전문화 인식에 미치는 상징적·심리적 영향: FGI 기반 정성적 접근", a:"나인규, <b>이병길</b>, 김준영", j:"한국산학기술학회논문지, 27(2), 887–897", doi:"https://doi.org/10.5762/KAIS.2026.27.2.887", cat:"dom", lang:"ko"},
  {y:2025, t:"Real-time indoor localization and safety applications using UWB in construction", a:"Jung Min Cho, Seungjin Jeong, Ju-Yong Kim, Gwang-Hee Kim, Jisun Lee, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 29(8), 100164", doi:"https://doi.org/10.1016/j.kscej.2025.100164", cat:"intl"},
  {y:2024, t:"Erratum to: A Study on Anchor Placement and 3D Positioning Algorithm for UWB Application in Small Sites", a:"Jung Min Cho, Seungjin Jeong, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 28(12), 6023-6025", doi:"https://doi.org/10.1007/s12205-024-7107-5", cat:"intl", note:"Erratum"},
  {y:2024, t:"Optimal layout of four anchors to improve accuracy of Ultra-Wide band based indoor positioning", a:"Jungmin Cho, <b>Byoungkil Lee</b>", j:"Expert Systems with Applications, 255, 124808", doi:"https://doi.org/10.1016/j.eswa.2024.124808", cat:"intl"},
  {y:2024, t:"A Study on Anchor Placement and 3D Positioning Algorithm for UWB Application in Small Sites", a:"Jung Min Cho, Seungjin Jeong, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 28(10), 4575-4587", doi:"https://doi.org/10.1007/s12205-024-2107-z", cat:"intl"},
  {y:2025, t:"Implementation of Integrated Smart Construction Monitoring System Based on Point Cloud Data and IoT Technique", a:"Ju-Yong Kim, Suhyun Kang, Jung Min Cho, Seungjin Jeong, Sanghee Kim, Youngje Sung, <b>Byoungkil Lee</b>, Gwang-Hee Kim", j:"Sensors, 25(13), 3997", doi:"https://doi.org/10.3390/s25133997", cat:"intl"},
  {y:2025, t:"실내측위를 위한 거리 측정에 적합한 다중주파수 WiFi 밴드 조합 제안", a:"정승진, 조정민, <b>이병길</b>", j:"한국측량학회지, 43(3), 341–351", doi:"https://doi.org/10.7848/ksgpc.2025.43.3.341", cat:"dom", lang:"ko"},
  {y:2025, t:"Generate point clouds with detected object information using YOLOv8s Seg model and RTK UAV photogrammetry", a:"Jung Min Cho, Seungjin Jeong, Jong-Seok Lee, Tae-Hoon Kim, Yoomi Moon, <b>Byoungkil Lee</b>", j:"J. KSGPC, 43(2), 283-293", doi:"https://doi.org/10.7848/ksgpc.2025.43.2.283", cat:"intl"},
  {y:2023, t:"Using a Teachable Machine for Detecting of Underground Facilities in Ground Penetrating Radar", a:"Su Min Jang, <b>Byoungkil Lee</b>", j:"J. KSGPC, 41(4), 265-271", doi:"http://dx.doi.org/10.7848/ksgpc.2023.41.4.265", cat:"intl"},
  {y:2022, t:"A Comparison of 3D MAPPING Data Validity by UAV Flight Path", a:"Yong-Seung Shin, Kyungsik Jeon, <b>Byoungkil Lee</b>", j:"J. Korea Academia-Industrial cooperation Society, 23(6), 117-124", doi:"https://doi.org/10.5762/kais.2022.23.6.117", cat:"dom"},
  {y:2022, t:"Comparative Analysis of the Hierarchy of Market Areas and Central Place System in Seoul", a:"Young Ki Oh, <b>Byoungkil Lee</b>, Sang-Kyeong Lee", j:"J. Korean Cadastre Information Association, 24(1), 65-76", doi:"https://doi.org/10.46416/jkcia.2022.04.24.1.65", cat:"dom"},
  {y:2022, t:"Application of UAV Photogrammetry to Slope-Displacement Measurement", a:"Jung Min Cho, Jongseok Lee, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 26(4), 1904-1913", doi:"https://doi.org/10.1007/s12205-021-1374-1", cat:"intl"},
  {y:2020, t:"The Unequal Impact of Natural Landscape Views on Housing Prices: Applying Visual Perception Model and Quantile Regression to Apartments in Seoul", a:"Hyejin Lee, <b>Byoungkil Lee</b>, Sang-Kyeong Lee", j:"Sustainability, 12(19), 8275", doi:"https://doi.org/10.3390/su12198275", cat:"intl"},
  {y:2018, t:"A Study on Utilization of Spatial Information for Urban Parks and Green Areas Management", a:"<b>Byoungkil Lee</b>, Yongwook Lee", j:"J. KCIA, 20(2), 151-162", doi:"https://doi.org/10.46416/jkcia.2018.08.20.2.151", cat:"dom"},
  {y:2018, t:"Review of High Definition Road Map Utilization for Cadastral Resurvey Project", a:"<b>Byoungkil Lee</b>, Hong Gi Park", j:"J. KCIA, 20(1), 97-107", doi:"https://doi.org/10.46416/jkcia.2018.04.20.1.97", cat:"dom"},
  {y:2017, t:"In-situ Self-calibration of Non-metric Camera and Digital Stereo Plotting for Public Survey", a:"Sang-Il Seo, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2016, t:"Analysis of Changes in Spatial Structure of Seoul by Analyzing the Land Price Changes of Station Influence Areas", a:"Hyunchol Koo, <b>Byoungkil Lee</b>, Chang Soo Lee", j:"J. KSGPC, 34(1), 63-70", doi:"https://doi.org/10.7848/ksgpc.2016.34.1.63", cat:"intl"},
  {y:2016, t:"Verifing Formation of Area of Influence of Subway Station through Land Value Distribution Analysis - Case Study on Seoul", a:"<b>Byoungkil Lee</b>, Sang-Kyeong Lee", j:"J. KSGPC, 34(4), 403-411", doi:"https://doi.org/10.7848/ksgpc.2016.34.4.403", cat:"intl"},
  {y:2014, t:"Effectiveness Analysis According to the Affiliation of Linear SOC Projects and Cadastral Resurvey Project", a:"<b>Byoungkil Lee</b>, Jong Sung Yoon, Jong Young Son", j:"J. KSGPC, 32(spc4_2), 393-400", doi:"https://doi.org/10.7848/ksgpc.2014.32.4-2.393", cat:"intl"},
  {y:2014, t:"Selection of Spatial Regression Model Using Point Pattern Analysis", a:"Hyun Su Shin, Sang-Kyeong Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC, 32(3), 225-231", doi:"https://doi.org/10.7848/ksgpc.2014.32.3.225", cat:"intl"},
  {y:2015, t:"Economic analysis of ubiquitous city operation using parametric and non-parametric estimation of the contingent valuation method", a:"Sang-Kyeong Lee, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering, 19(5), 1475-1482", doi:"https://doi.org/10.1007/s12205-013-0402-1", cat:"intl"},
  {y:2014, t:"Efficiency Analysis of Mobile Geographic Survey System", a:"Sang-Il Seo, <b>Byoungkil Lee</b>, Jong-In Kim", j:"J. KSGPC, 32(5), 487-493", doi:"https://doi.org/10.7848/ksgpc.2014.32.5.487", cat:"intl"},
  {y:2014, t:"Application of the L-index to the Delineation of Market Areas of Retail Businesses", a:"Sang-Kyeong Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2014, t:"Delimiting boundaries of market areas of central places using the density of retail facilities in an urban space", a:"<b>Byoungkil Lee</b>, Sang-Kyeong Lee", j:"International Journal of Urban Sciences", doi:null, cat:"intl"},
  {y:2013, t:"A Study on the Site Calibration of Network RTK Surveying", a:"Han Jun Choi, <b>Byoungkil Lee</b>, Sang Ho Yeon", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2013, t:"Assessing the Appropriateness of the Spatial Distribution of Standard Lots Using the L-index", a:"Sang-Kyeong Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2013, t:"Assessing the Maturity of Central Place Using Focal Location Quotients", a:"<b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2012, t:"Estimation of Canopy Cover in Forest Using KOMPSAT-2 Satellite Images", a:"Anjin Chang, Yongmin Kim, Yongil Kim, <b>Byoungkil Lee</b>, Yang-Dam Eo", j:"J. Korean Society for Geospatial Information Science", doi:null, cat:"dom"},
  {y:2011, t:"Accuracy Assessment of Fishery Map Conversion to World Geodetic System", a:"Seungyeol Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2011, t:"Generation of the Building Layer of Large-scale Digital Map Using Multi-Oblique Images", a:"Jai-Youl Song, <b>Byoungkil Lee</b>", j:"J. KSGPC, 29(6), 621-629", doi:"https://doi.org/10.7848/ksgpc.2011.29.6.621", cat:"intl"},
  {y:2011, t:"A Study on the Classification of Geospatial Industry based on the Korea Standard Industry Classification", a:"Jae-Seong Ahn, Hyung-Tae Kim, Min Heo, <b>Byoungkil Lee</b>", j:"J. KSGPC, 29(4), 421-428", doi:"https://doi.org/10.7848/ksgpc.2011.29.4.421", cat:"intl"},
  {y:2009, t:"Experiment of 3D LOS Analysis of Gridded Terrestrial LiDAR Data", a:"T. M. Hong, Pyeon Mu-Wook, Nam Gi Kang, <b>Byoungkil Lee</b>, Chang Jae Kim", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2009, t:"Accuracy Evaluation of LiDAR Measurement in Forest Area", a:"Sang-Hoon Lee, <b>Byoungkil Lee</b>, Kim Jin-Kwang, Chang-Jae Kim", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2009, t:"Experiment of Propagation for Development of the RTLS to the Construction site", a:"Jae-Sun Park, Sang-Boem Lim, Pyeon Mu-Wook, Tae-min Hong, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2008, t:"Effect of Prior Probabilities on the Classification Accuracy under the Condition of Poor Separability", a:"Chang-Jae Kim, Yang Dam Eo, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2008, t:"Experiment on Camera Platform Calibration of a Multi-Looking Camera System using single Non-Metric Camera", a:"Changno Lee, <b>Byoungkil Lee</b>, Yang-Dam Eo", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2006, t:"Registration of aerial imagery and aerial LiDAR data using centroids of plane roof surfaces as control information", a:"Tae-Suk Kwak, Yongil Kim, Ki-Yun Yu, <b>Byoungkil Lee</b>", j:"KSCE Journal of Civil Engineering", doi:null, cat:"intl"},
  {y:2006, t:"An Evaluation of Spatial Interpolation of Statistical Information Using Dasymetric Mapping", a:"<b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2001, t:"An Application of Spatial Classification Methods for the Improvement of Classification Accuracy", a:"Jae-joon Jeong, <b>Byoungkil Lee</b>, Hyung-Tae Kim, Yong-Il Kim", j:"J. Korean Society for Geospatial Information System", doi:null, cat:"dom"},
  {y:2000, t:"Conceptual Design of CAII(Computer Aided Image Interpretation) System for High Resolution Satellite Image", a:"<b>Byoungkil Lee</b>, Yongil Kim, Yang Dam Eo, Min-Ho Park", j:"Journal of the Korean Society of Civil Engineers", doi:null, cat:"dom"},
  {y:1999, t:"Analyzing the Spatial Distribution Pattern of Image Classification Error", a:"Yongil Kim, Yang Dam Eo, <b>Byoungkil Lee</b>", j:"J. Japan Society of Photogrammetry and Remote Sensing, 38(2), 53-60", doi:"https://doi.org/10.4287/jsprs.38.2_53", cat:"intl"},
  {y:2023, t:"GCP and PPK utilization plan to deal with RTK signal interruption in RTK-UAV photogrammetry", a:"Jungmin Cho, <b>Byoungkil Lee</b>", j:"Drones, 7(4), 265", doi:"https://doi.org/10.3390/drones7040265", cat:"intl"},
  {y:2024, t:"Limitations of 3D Indoor Positioning Using 2.4 GHz WiFi", a:"Seungjin Jeong, Jungmin Cho, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2021, t:"A study on the accuracy evaluation of UAV photogrammetry using oblique and vertical images", a:"Jungmin Cho, Jongseok Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2020, t:"A study on the optimal shooting conditions of UAV for 3D production and orthophoto generation", a:"Jungmin Cho, Jongseok Lee, <b>Byoungkil Lee</b>", j:"J. KSGPC", doi:null, cat:"intl"},
  {y:2021, t:"A Study on the Displacement Measurement of the Slope using Network RTK UAV", a:"Jungmin Cho, Jongseok Lee, Jaewoo Yang, <b>Byoungkil Lee</b>", j:"J. Korean Society of Hazard Mitigation", doi:null, cat:"dom"},
  {y:2025, t:"Effects of Introducing the Safety Supervisor System on the Reduction of Accidents and Inspection Findings: Focusing on Mid-sized Construction Company D", a:"Byoungkil Lee and 2 others", j:"Journal of Safety Culture, 44", doi:null, cat:"dom"},
  {y:2025, t:"안전업무 효율성 제고를 위한 건설현장 공사담당자 명칭, 직무통합 적용방안 연구", a:"오수찬, <b>이병길</b>, 안승용", j:"안전문화연구, 44, 91–105", doi:"https://doi.org/10.52902/kjsc.2025.44.91", cat:"dom", lang:"ko"},
  {y:2023, t:"A Study on Pothole Detection Using Pre-trained Deep Learning Models Based on UAV Imagery", a:"Suho Cho, Minseok Kim, Jungmin Cho, Seungjin Jeong, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", doi:null, cat:"conf"},
  {y:2023, t:"Estimation of Soil Properties in Incheon Metropolitan City Using Standard Penetration Test Public Data", a:"Minseok Kim, Suho Cho, Jungmin Cho, Seungjin Jeong, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", doi:null, cat:"conf"},
  {y:2022, t:"Accuracy Evaluation of Aerial Triangulation for UAV with Interrupted RTK Signal", a:"Minseok Kim, Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", doi:null, cat:"conf"},
  {y:2009, t:"Development of RTLS Access Point Allocation Prototype for Location Tracking in Construction Site", a:"<b>Byoungkil Lee</b>", j:"NCM 2009", doi:null, cat:"conf"},
  {y:2009, t:"Automation of 3D GIS Analysis for Measuring Sunlight and View Value of Apartment Housing", a:"<b>Byoungkil Lee</b>", j:"Korea Planning Association Spring Conference 2009", doi:null, cat:"conf"},
  {y:2009, t:"Intelligent Earth Work using the Process Simulation", a:"<b>Byoungkil Lee</b>", j:"The 4th International Symposium on Embedded Technology", doi:null, cat:"conf"},
  {y:2024, t:"A Study of Real-Time Dynamic Indoor Positioning of Construction Site Workers", a:"Jungmin Cho, Seungjin Jeong, Jongseok Lee, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", doi:null, cat:"conf"},
  {y:2024, t:"Efficient Point Cloud Preprocessing and Object Extraction Using UAV-Based RGB Imagery and Overlapping Photogrammetry", a:"Jungmin Cho, Seungjin Jeong, Jongseok Lee, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", doi:null, cat:"conf"},
  {y:2025, t:"Operational Plan for the Public Surveying Implementer Council to Improve the Compliance Rate of Public Surveying Performance Evaluations", a:"Joon Kyu Park, Tae Hoon Kim, Eun Ji An, <b>Byoungkil Lee</b>", j:"J. KSGPC, 43(6), 727-738", doi:"https://doi.org/10.7848/ksgpc.2025.43.6.727", cat:"intl"},
  {y:2026, t:"Automatic Extraction of Linear Infrastructure Objects from UAV LiDAR-RGB Fused Point Clouds", a:"Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSGPC Annual Conference", doi:null, cat:"conf"},
  {y:2026, t:"Automatic Extraction of Linear Infrastructure Objects from MMS LiDAR-RGB Fused Point Clouds", a:"Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSGPC Annual Conference", doi:null, cat:"conf"},
  {y:2026, t:"Construction of an Advanced Infrastructure Inspection and Digital Twin-Linked System Using a UWB-ROS2 SLAM Robot", a:"Seongmin Lee, Jungmin Cho, Na Yeon Kim, Seungjin Jeong, Seyoon Yoon, <b>Byoungkil Lee</b>", j:"KSCE Annual Conference", note:"Scheduled, October 2026", doi:null, cat:"conf"},
  {y:2026, t:"A Study on Anchor Coordinate Self-Determination and Displacement Measurement Using the Many-to-Many 1D Observation Range of UWB Sensors", a:"Seungjin Jeong, Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSGPC Annual Conference", doi:null, cat:"conf"},
  {y:2026, t:"Effects of DSM Resolution and Walking Time on Shade-Aware Route Selection: A Case Study of Five Pedestrian Routes", a:"Na Yeon Kim, Jungmin Cho, <b>Byoungkil Lee</b>", j:"KSGPC Annual Conference", doi:null, cat:"conf"}
];

(function(){
  function pad2(n){ return n < 10 ? '0' + n : String(n); }

  // JIF percentiles use the journal category and publication year. Historical
  // rank-derived values are identified as such; unverified years are omitted.
  var jcrByDoi = {
    'https://doi.org/10.1016/j.kscej.2025.100164': {year:2025, text:'2025 JCR · Q3 · JIF percentile 48.2% (Engineering, Civil)'},
    'https://doi.org/10.1007/s12205-024-7107-5': {year:2024, text:'2024 JCR · Q3 · JIF percentile 45.9% (Engineering, Civil)'},
    'https://doi.org/10.1007/s12205-024-2107-z': {year:2024, text:'2024 JCR · Q3 · JIF percentile 45.9% (Engineering, Civil)'},
    'https://doi.org/10.1016/j.eswa.2024.124808': {year:2024, text:'2024 JCR · Q1 · JIF percentile 93.9% (Operations Research & Management Science)'},
    'https://doi.org/10.3390/s25133997': {year:2025, text:'2025 JCR · Q2 · JIF percentile 71.0% (Instruments & Instrumentation)'},
    'https://doi.org/10.3390/drones7040265': {year:2023, text:'2023 JCR · Q1 · JIF percentile 78.6% (Remote Sensing)'},
    'https://doi.org/10.3390/su12198275': {year:2020, text:'2020 JCR · Q2 · JIF percentile 54.93% (Environmental Sciences)'},
    // Calculated from category ranks 87/139 and 93/126, respectively.
    'https://doi.org/10.1007/s12205-021-1374-1': {year:2022, text:'2022 JCR · Q3 · JIF percentile 37.77% (Engineering, Civil; calculated from rank)'},
    'https://doi.org/10.1007/s12205-013-0402-1': {year:2015, text:'2015 JCR · Q3 · JIF percentile 26.59% (Engineering, Civil; calculated from rank)'}
  };

  function renderCiteList(elId, cat){
    var el = document.getElementById(elId);
    if (!el) return;
    var items = publicationsData.filter(function(p){ return p.cat === cat; })
      .sort(function(a,b){ return b.y - a.y; });
    var n = items.length;
    var html = items.map(function(p, idx){
      var num = n - idx;
      var noteHtml = p.note ? ' [' + p.note + ']' : '';
      var doiHtml = p.doi ? ' <a href="' + p.doi + '" target="_blank" rel="noopener">' + p.doi + '</a>' : '';
      var metric = jcrByDoi[p.doi];
      var metricHtml = metric && metric.year === p.y ? ' <span class="publication-metric">' + metric.text.replace(/&/g, '&amp;') + '</span>' : '';
      var langAttr = p.lang ? ' lang="' + p.lang + '"' : '';
      return '<li class="cite-item"' + langAttr + '><span class="cite-num">' + pad2(num) + '.</span> ' +
        p.a + ' (' + p.y + ') ' + p.t + noteHtml + ', <em>' + p.j + '</em>.' + doiHtml + metricHtml + '</li>';
    }).join('');
    el.innerHTML = html;
  }

  function initPubs(){
    var statPapersEl = document.getElementById('statPapers');
    if (statPapersEl) statPapersEl.textContent = publicationsData.length;

    renderCiteList('intlList', 'intl');
    renderCiteList('domList', 'dom');
    renderCiteList('confList', 'conf');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPubs);
  } else {
    initPubs();
  }
})();
