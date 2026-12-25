import type { Language, Product, Industry } from "@/types";
import { products } from "@/lib/content/products";
import { industries } from "@/lib/content/industries";

type LocalizedProductOverride = Partial<
  Pick<Product, "name" | "category" | "tagline" | "description" | "applications" | "specs">
>;

type LocalizedIndustryOverride = Partial<
  Pick<Industry, "name" | "description" | "requirements">
>;

const PRODUCT_TRANSLATIONS: Record<
  Exclude<Language, "en">,
  Record<string, LocalizedProductOverride>
> = {
  hi: {
    "fibc-jumbo-bags": {
      name: "FIBC / जंबो बैग्स",
      category: "FIBC / बल्क बैग्स",
      tagline: "उद्योग के भार के लिए निर्मित।",
      description:
        "हमारे FIBC / बल्क बैग्स (फ्लेक्सिबल इंटरमीडिएट बल्क कंटेनर) दानेदार, पाउडर और अर्ध-प्रवाह योग्य थोक सामग्री के कुशल भंडारण और परिवहन के लिए डिज़ाइन किए गए हैं। 500 किग्रा से 2,000 किग्रा क्षमता और 90 GSM - 240 GSM फैब्रिक वज़न में उपलब्ध, ये उच्च-तन्यता बुने हुए पॉलीप्रोपाइलीन फैब्रिक से निर्मित होते हैं और टॉप/बॉटम स्पाउट, डफल टॉप तथा फुल ओपन टॉप विकल्पों में आते हैं। खतरनाक सामग्री के परिवहन हेतु UN-प्रमाणित विकल्प भी उपलब्ध हैं।",
      applications: [
        "सीमेंट और निर्माण सामग्री",
        "रासायनिक पाउडर और दाने",
        "कृषि अनाज और बीज",
        "खनन और खनिज अयस्क",
        "फूड-ग्रेड थोक सामग्री",
      ],
      specs: [
        { parameter: "क्षमता सीमा", value: "500 किग्रा – 2,000 किग्रा" },
        { parameter: "फैब्रिक GSM", value: "90 GSM - 240 GSM" },
        { parameter: "बैग प्रकार", value: "U-पैनल, सर्कुलर, बैफल, क्रॉस-कॉर्नर" },
        { parameter: "क्लोज़र विकल्प", value: "स्पाउट टॉप, डफल टॉप, फुल ओपन टॉप" },
        { parameter: "सेफ्टी फैक्टर", value: "5:1 (सिंगल-ट्रिप) / 6:1 (मल्टी-ट्रिप)" },
        { parameter: "कच्चा माल", value: "100% वर्जिन PP रेज़िन" },
        { parameter: "कोटिंग", value: "लैमिनेटेड / अनलैमिनेटेड" },
        { parameter: "UN प्रमाणन", value: "खतरनाक माल परिवहन के लिए उपलब्ध" },
        { parameter: "UV स्थिरीकरण", value: "200–1,200 KLY (भौगोलिक क्षेत्र के अनुसार)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "PP बुने हुए बोरे और बैग",
      category: "मानक पैकेजिंग",
      tagline: "टिकाऊ। भरोसेमंद। बड़े पैमाने पर आपूर्ति।",
      description:
        "पॉलीप्रोपाइलीन बुने हुए बोरे औद्योगिक पैकेजिंग का मुख्य आधार हैं। फ्लैट या ट्यूबलर बुने हुए PP टेप से निर्मित, ये बोरे उत्कृष्ट तन्यता शक्ति, फटने से प्रतिरोध और नमी नियंत्रण प्रदान करते हैं। 8 रंगों तक फ्लेक्सोग्राफिक या ग्रैव्योर प्रिंटिंग के साथ लैमिनेटेड और अनलैमिनेटेड विकल्पों में उपलब्ध।",
      applications: [
        "उर्वरक और कृषि रसायन",
        "खाद्यान्न: चावल, गेहूँ, दालें",
        "पशु आहार और मिश्रण",
        "सीमेंट और निर्माण सामग्री",
        "नमक और खनिज पाउडर",
        "रेत और सिलिका",
      ],
      specs: [
        { parameter: "क्षमता सीमा", value: "10 किग्रा - 100 किग्रा" },
        { parameter: "फैब्रिक GSM", value: "45 GSM - 90 GSM" },
        { parameter: "फैब्रिक प्रकार", value: "फ्लैट / ट्यूबलर बुना हुआ PP" },
        { parameter: "लैमिनेशन", value: "BOPP / PE लैमिनेटेड या अनलैमिनेटेड" },
        { parameter: "क्लोज़र विकल्प", value: "ओपन माउथ सिलाई, पिंच बॉटम, हीट सील" },
        { parameter: "प्रिंटिंग", value: "फ्लेक्सोग्राफिक या ग्रैव्योर, 8 रंगों तक" },
        { parameter: "इनर लाइनर", value: "अनुरोध पर PE लाइनर उपलब्ध" },
        { parameter: "हैंडल विकल्प", value: "अनुरोध पर उपलब्ध" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "PP पाउच और फ्लेक्सिबल पैकेजिंग",
      category: "फ्लेक्सिबल पैकेजिंग",
      tagline: "प्रस्तुति और सुरक्षा का संगम।",
      description:
        "हमारे PP पाउच और फ्लेक्सिबल पैकेजिंग समाधान उन अनुप्रयोगों के लिए हैं जहाँ प्रस्तुति, शेल्फ आकर्षण और उत्पाद सुरक्षा समान रूप से महत्वपूर्ण हैं। खाद्य, उपभोक्ता वस्तुओं और औद्योगिक पुर्जों के लिए उपयुक्त।",
      applications: [
        "खुदरा खाद्य उत्पाद",
        "उपभोक्ता वस्तुओं की पैकेजिंग",
        "छोटे औद्योगिक पुर्जे",
        "बीज और मसाला पाउच",
        "प्रचार और सैंपल पैक",
      ],
      specs: [
        { parameter: "पाउच प्रकार", value: "स्टैंड-अप, गसेटेड, विकेटेड, फ्लैट" },
        { parameter: "प्रिंटिंग", value: "ग्रैव्योर या फ्लेक्सोग्राफिक, मल्टी-कलर" },
        { parameter: "क्लोज़र", value: "हीट सील, ज़िप लॉक, स्पाउट (वैकल्पिक)" },
        { parameter: "सामग्री", value: "PP, CPP, BOPP, PET लैमिनेट्स" },
        { parameter: "कस्टमाइज़ेशन", value: "फुल सरफेस प्रिंट, विंडो, ज़िपर" },
      ],
    },
    "pp-fabric-rolls": {
      name: "PP फैब्रिक रोल्स",
      category: "कच्चा माल",
      tagline: "डाउनस्ट्रीम निर्माण का आधार।",
      description:
        "PP फैब्रिक रोल्स निरंतर रोल में आपूर्ति किए जाने वाले फ्लैट या ट्यूबलर बुने हुए पॉलीप्रोपाइलीन फैब्रिक हैं। ये बैग कन्वर्टर्स और निर्माताओं के लिए आधार सामग्री हैं। 45 GSM - 240 GSM रेंज में लैमिनेटेड या अनलैमिनेटेड उपलब्ध।",
      applications: [
        "बैग रूपांतरण और निर्माण",
        "पैकेजिंग निर्माता",
        "सुरक्षात्मक रैपिंग सामग्री",
        "औद्योगिक लाइनिंग अनुप्रयोग",
      ],
      specs: [
        { parameter: "स्वरूप", value: "फ्लैट / ट्यूबलर रोल्स" },
        { parameter: "क्षमता", value: "अनुरोध पर" },
        { parameter: "कोटिंग विकल्प", value: "लैमिनेटेड / अनलैमिनेटेड" },
        { parameter: "चौड़ाई सीमा", value: "कस्टम — अनुरोध पर उपलब्ध" },
        { parameter: "GSM सीमा", value: "45 GSM - 240 GSM" },
        { parameter: "रोल लंबाई", value: "ऑर्डर के अनुसार कस्टम" },
      ],
    },
    "bopp-bags": {
      name: "BOPP बैग्स",
      category: "प्रीमियम पैकेजिंग",
      tagline: "जहाँ ब्रांड दृश्यता और मजबूती मिलते हैं।",
      description:
        "BOPP बैग्स बुने हुए PP की मजबूती को उच्च-स्पष्टता BOPP फिल्म के साथ जोड़ते हैं, जो फोटोग्राफिक-गुणवत्ता ग्राफिक्स प्रदान करते हैं। 10 किग्रा - 50 किग्रा क्षमता और 45 GSM - 90 GSM फैब्रिक वज़न में उपलब्ध।",
      applications: [
        "ब्रांडेड सीमेंट और निर्माण उत्पाद",
        "खुदरा उर्वरक बैग",
        "पेट फूड और पशु पोषण",
        "विशेष रसायन",
        "चावल और प्रीमियम अनाज",
      ],
      specs: [
        { parameter: "क्षमता सीमा", value: "10 किग्रा - 50 किग्रा" },
        { parameter: "फैब्रिक GSM", value: "45 GSM - 90 GSM" },
        { parameter: "बाहरी परत", value: "BOPP लैमिनेटेड फिल्म" },
        { parameter: "आंतरिक परत", value: "बुना हुआ PP सबस्ट्रेट" },
        { parameter: "प्रिंटिंग", value: "रोटोग्रैव्योर — 10 रंगों तक फोटो-क्वालिटी" },
        { parameter: "क्लोज़र विकल्प", value: "पिंच बॉटम, ओपन माउथ सिलाई" },
        { parameter: "इनर लाइनर", value: "अनुरोध पर PE लाइनर उपलब्ध" },
      ],
    },
    tarpaulins: {
      name: "तिरपाल (Tarpaulins)",
      category: "सुरक्षात्मक कवर",
      tagline: "खुले वातावरण के लिए भारी-भरकम सुरक्षा।",
      description:
        "हमारे तिरपाल उच्च-घनत्व बुने हुए पॉलीएथिलीन या पॉलीप्रोपाइलीन से प्रबलित किनारों और UV स्थिरीकरण के साथ निर्मित होते हैं।",
      applications: [
        "ट्रक और कार्गो कवरिंग",
        "निर्माण स्थल सुरक्षा",
        "कृषि उपज भंडारण",
        "औद्योगिक यार्ड कवर",
        "अस्थायी आश्रय और ग्राउंड शीट",
      ],
      specs: [
        { parameter: "सामग्री", value: "HDPE / PP बुना हुआ लैमिनेटेड" },
        { parameter: "UV स्थिरीकरण", value: "हाँ — लंबे बाहरी उपयोग हेतु" },
        { parameter: "किनारे की फिनिश", value: "एल्यूमीनियम ग्रोमेट्स के साथ प्रबलित हेम" },
        { parameter: "सीम प्रकार", value: "हीट-सील्ड (कस्टम) / सिला हुआ" },
        { parameter: "आकार", value: "मानक और कस्टम आयाम उपलब्ध" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "HDPE / LDPE उत्पाद",
      category: "पॉलीएथिलीन उत्पाद",
      tagline: "नमी अवरोध और लचीले समाधान।",
      description:
        "हमारी HDPE और LDPE उत्पाद श्रृंखला में लाइनर बैग, श्रिंक फिल्म, स्ट्रेच रैप और फ्लैट या गसेटेड पॉली बैग शामिल हैं।",
      applications: [
        "FIBC इनर लाइनर",
        "औद्योगिक श्रिंक रैपिंग",
        "नमी-अवरोधक पैकेजिंग",
        "पैलेट स्ट्रेच रैपिंग",
        "सामान्य प्रयोजन पॉली बैग",
      ],
      specs: [
        { parameter: "सामग्री", value: "HDPE, LDPE, LLDPE" },
        { parameter: "उत्पाद", value: "लाइनर बैग, श्रिंक फिल्म, स्ट्रेच रैप, पॉली बैग" },
        { parameter: "गेज सीमा", value: "अनुरोध पर उपलब्ध" },
        { parameter: "कस्टमाइज़ेशन", value: "चौड़ाई, लंबाई, गेज, एंटी-स्टैटिक विकल्प" },
      ],
    },
    geotextiles: {
      name: "जियोटेक्सटाइल्स",
      category: "बुनियादी ढाँचा सामग्री",
      tagline: "संरचना के नीचे की ज़मीन के लिए इंजीनियर फ़ैब्रिक।",
      description:
        "विहानी ट्रांसओशनिक के जियोटेक्सटाइल फैब्रिक सड़क, रेलवे, कटाव नियंत्रण और जल निकासी के लिए डिज़ाइन किए गए हैं। 70 GSM - 330 GSM में उपलब्ध।",
      applications: [
        "सड़क और राजमार्ग निर्माण",
        "रेलवे तटबंध स्थिरीकरण",
        "ढलानों पर कटाव नियंत्रण",
        "लैंडफिल और जल निकासी प्रणाली",
        "नींव सुदृढ़ीकरण",
      ],
      specs: [
        { parameter: "क्षमता", value: "अनुरोध पर" },
        { parameter: "GSM सीमा", value: "70 GSM - 330 GSM" },
        { parameter: "निर्माण", value: "बुना हुआ / गैर-बुना हुआ" },
        { parameter: "आपूर्ति रूप", value: "रोल फॉर्म" },
        { parameter: "अनुप्रयोग", value: "पृथक्करण, निस्पंदन, जल निकासी, सुदृढ़ीकरण" },
        { parameter: "मानक", value: "लागू इंजीनियरिंग मानकों के अनुरूप" },
      ],
    },
  },
  es: {
    "fibc-jumbo-bags": {
      name: "FIBC / Sacos Jumbo",
      category: "FIBC / Sacos a Granel",
      tagline: "Diseñados para el peso de la industria.",
      description:
        "Nuestros FIBC / Sacos a Granel (Contenedores Flexibles Intermedios para Granel) están diseñados para el almacenamiento y transporte eficiente de materiales granulares, en polvo y semifluibles. Disponibles en capacidades de 500 kg a 2,000 kg y gramajes de 90 GSM - 240 GSM, fabricados con tejido de polipropileno de alta tenacidad y opciones certificadas UN.",
      applications: [
        "Cemento y materiales de construcción",
        "Polvos y gránulos químicos",
        "Granos y semillas agrícolas",
        "Minería y minerales",
        "Ingredientes alimentarios a granel",
      ],
      specs: [
        { parameter: "Rango de Capacidad", value: "500 kg – 2,000 kg" },
        { parameter: "GSM del Tejido", value: "90 GSM - 240 GSM" },
        { parameter: "Tipos de Saco", value: "Panel en U, Circular, Baffle, Esquina cruzada" },
        { parameter: "Opciones de Cierre", value: "Válvula superior, Falda superior, Boca abierta" },
        { parameter: "Factor de Seguridad", value: "5:1 (Un solo uso) / 6:1 (Multiuso)" },
        { parameter: "Materia Prima", value: "Resina PP 100% Virgen" },
        { parameter: "Recubrimiento", value: "Laminado / Sin laminar" },
        { parameter: "Certificación UN", value: "Disponible para mercancías peligrosas" },
        { parameter: "Estabilización UV", value: "200–1,200 KLY (según geografía)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "Sacos y Bolsas Tejidos de PP",
      category: "Embalaje Estándar",
      tagline: "Duraderos. Confiables. A gran escala.",
      description:
        "Los sacos tejidos de polipropileno son esenciales en el embalaje industrial. Ofrecen excelente resistencia a la tracción y al desgarro, con impresión flexográfica o huecograbado de hasta 8 colores.",
      applications: [
        "Fertilizantes y agroquímicos",
        "Granos: arroz, trigo, legumbres",
        "Alimento balanceado animal",
        "Cemento y áridos",
        "Sal y polvos minerales",
        "Arena y sílice",
      ],
      specs: [
        { parameter: "Rango de Capacidad", value: "10 kg - 100 kg" },
        { parameter: "GSM del Tejido", value: "45 GSM - 90 GSM" },
        { parameter: "Tipo de Tejido", value: "PP tejido plano / tubular" },
        { parameter: "Laminación", value: "Laminado BOPP / PE o sin laminar" },
        { parameter: "Opciones de Cierre", value: "Boca abierta cosida, Fondo pinch, Termosellado" },
        { parameter: "Impresión", value: "Flexográfica o huecograbado, hasta 8 colores" },
        { parameter: "Forro Interior", value: "Forro PE disponible bajo pedido" },
        { parameter: "Opciones de Asa", value: "Disponible bajo pedido" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "Bolsas PP y Embalaje Flexible",
      category: "Embalaje Flexible",
      tagline: "La presentación se une a la protección.",
      description:
        "Nuestras bolsas PP y soluciones flexibles atienden aplicaciones donde la presentación en estantería y la protección del producto son igualmente importantes.",
      applications: [
        "Productos alimentarios minoristas",
        "Embalaje de bienes de consumo",
        "Piezas industriales pequeñas",
        "Bolsas de semillas y especias",
        "Envases promocionales",
      ],
      specs: [
        { parameter: "Tipos de Bolsa", value: "Stand-up, Fuelle, Wicketed, Plana" },
        { parameter: "Impresión", value: "Huecograbado o flexográfica multicolor" },
        { parameter: "Cierres", value: "Termosellado, Zip lock, Boquilla (opcional)" },
        { parameter: "Materiales", value: "Laminados PP, CPP, BOPP, PET" },
        { parameter: "Personalización", value: "Impresión completa, ventana, cremallera" },
      ],
    },
    "pp-fabric-rolls": {
      name: "Rollos de Tejido PP",
      category: "Materias Primas",
      tagline: "El sustrato para fabricación posterior.",
      description:
        "Rollos continuos de tejido de polipropileno plano o tubular para convertidores y fabricantes, disponibles en 45 GSM - 240 GSM.",
      applications: [
        "Conversión y fabricación de sacos",
        "Fabricantes de embalaje",
        "Material de envoltura protectora",
        "Revestimientos industriales",
      ],
      specs: [
        { parameter: "Formato", value: "Rollos planos / tubulares" },
        { parameter: "Capacidad", value: "Bajo pedido" },
        { parameter: "Recubrimiento", value: "Laminado / Sin laminar" },
        { parameter: "Ancho", value: "Personalizado — bajo pedido" },
        { parameter: "Rango GSM", value: "45 GSM - 240 GSM" },
        { parameter: "Longitud del Rollo", value: "Personalizada por pedido" },
      ],
    },
    "bopp-bags": {
      name: "Sacos BOPP",
      category: "Embalaje Premium",
      tagline: "Visibilidad de marca y rendimiento estructural.",
      description:
        "Los sacos BOPP combinan la resistencia del tejido de PP con película BOPP de alta claridad en capacidades de 10 kg - 50 kg y 45 GSM - 90 GSM.",
      applications: [
        "Cemento y productos de construcción de marca",
        "Fertilizantes minoristas",
        "Alimento para mascotas",
        "Químicos especializados",
        "Arroz y granos premium",
      ],
      specs: [
        { parameter: "Rango de Capacidad", value: "10 kg - 50 kg" },
        { parameter: "GSM del Tejido", value: "45 GSM - 90 GSM" },
        { parameter: "Capa Exterior", value: "Película laminada BOPP" },
        { parameter: "Capa Interior", value: "Sustrato tejido PP" },
        { parameter: "Impresión", value: "Rotograbado fotográfico, hasta 10 colores" },
        { parameter: "Opciones de Cierre", value: "Fondo pinch, Boca abierta cosida" },
        { parameter: "Forro Interior", value: "Forro PE disponible bajo pedido" },
      ],
    },
    tarpaulins: {
      name: "Lonas (Tarpaulins)",
      category: "Cubiertas Protectoras",
      tagline: "Protección pesada para exteriores.",
      description:
        "Lonas fabricadas con polietileno o polipropileno tejido de alta densidad con bordes reforzados y estabilización UV.",
      applications: [
        "Cobertura de camiones y carga",
        "Protección en obras",
        "Almacenamiento agrícola",
        "Cubiertas industriales",
        "Refugios temporales",
      ],
      specs: [
        { parameter: "Material", value: "HDPE / PP tejido laminado" },
        { parameter: "Estabilización UV", value: "Sí — exposición exterior prolongada" },
        { parameter: "Acabado de Bordes", value: "Dobladillo reforzado con ojales de aluminio" },
        { parameter: "Tipo de Costura", value: "Termosellado / Cosido" },
        { parameter: "Tamaños", value: "Dimensiones estándar y personalizadas" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "Productos HDPE / LDPE",
      category: "Productos de Polietileno",
      tagline: "Barreras contra la humedad y soluciones flexibles.",
      description:
        "Bolsas interiores, películas termorretráctiles, film estirable y bolsas de polietileno para barrera contra humedad y resistencia química.",
      applications: [
        "Forros interiores para FIBC",
        "Envoltura retráctil industrial",
        "Embalaje con barrera de humedad",
        "Envoltura de palets",
        "Bolsas multiuso",
      ],
      specs: [
        { parameter: "Materiales", value: "HDPE, LDPE, LLDPE" },
        { parameter: "Productos", value: "Forros, film retráctil, stretch, bolsas" },
        { parameter: "Calibre", value: "Disponible bajo pedido" },
        { parameter: "Personalización", value: "Ancho, largo, calibre, antiestático" },
      ],
    },
    geotextiles: {
      name: "Geotextiles",
      category: "Materiales de Infraestructura",
      tagline: "Tejido de ingeniería para el suelo bajo la estructura.",
      description:
        "Telas geotextiles para ingeniería civil, estabilización de suelos, drenaje y control de erosión en 70 GSM - 330 GSM.",
      applications: [
        "Construcción de carreteras",
        "Estabilización ferroviaria",
        "Control de erosión en taludes",
        "Sistemas de drenaje y vertederos",
        "Refuerzo de cimentaciones",
      ],
      specs: [
        { parameter: "Capacidad", value: "Bajo pedido" },
        { parameter: "Rango GSM", value: "70 GSM - 330 GSM" },
        { parameter: "Construcción", value: "Tejido / No tejido" },
        { parameter: "Formato", value: "En rollo" },
        { parameter: "Aplicaciones", value: "Separación, Filtración, Drenaje, Refuerzo" },
        { parameter: "Normas", value: "Conforme a normas de ingeniería aplicables" },
      ],
    },
  },
  fr: {
    "fibc-jumbo-bags": {
      name: "FIBC / Big Bags",
      category: "FIBC / Sacs en Vrac",
      tagline: "Conçus pour le poids de l'industrie.",
      description:
        "Nos FIBC / Sacs en Vrac (Grands Récipients Souples pour Vrac) sont conçus pour le stockage et le transport de matériaux granulaires et pulvérulents de 500 kg à 2 000 kg en grammage 90 GSM - 240 GSM.",
      applications: [
        "Ciment et matériaux de construction",
        "Poudres et granulés chimiques",
        "Céréales et semences agricoles",
        "Mines et minerais",
        "Ingrédients alimentaires en vrac",
      ],
      specs: [
        { parameter: "Capacité", value: "500 kg – 2,000 kg" },
        { parameter: "Grammage (GSM)", value: "90 GSM - 240 GSM" },
        { parameter: "Types de Sacs", value: "U-panel, Circulaire, Baffle, Coins croisés" },
        { parameter: "Fermetures", value: "Goulotte, Jupe, Ouverture totale" },
        { parameter: "Facteur de Sécurité", value: "5:1 (Usage unique) / 6:1 (Réutilisable)" },
        { parameter: "Matière Première", value: "Résine PP 100 % vierge" },
        { parameter: "Enduction", value: "Laminé / Non laminé" },
        { parameter: "Certification UN", value: "Disponible pour matières dangereuses" },
        { parameter: "Stabilisation UV", value: "200–1 200 KLY (selon la zone)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "Sacs Tissés en PP",
      category: "Emballage Standard",
      tagline: "Durables. Fiables. Livrés à grande échelle.",
      description:
        "Les sacs tissés en polypropylène offrent une excellente résistance à la traction et à la déchirure, en capacité 10 kg - 100 kg, 45 GSM - 90 GSM, avec impression jusqu'à 8 couleurs.",
      applications: [
        "Engrais et produits agrochimiques",
        "Céréales : riz, blé, légumineuses",
        "Alimentation animale",
        "Ciment et granulats",
        "Sel et poudres minérales",
        "Sable et silice",
      ],
      specs: [
        { parameter: "Capacité", value: "10 kg - 100 kg" },
        { parameter: "Grammage (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Type de Tissu", value: "PP tissé plat / tubulaire" },
        { parameter: "Lamination", value: "Laminé BOPP / PE ou non laminé" },
        { parameter: "Fermetures", value: "Bouche ouverte cousue, Fond pincé, Thermosoudé" },
        { parameter: "Impression", value: "Flexographie ou héliogravure, jusqu'à 8 couleurs" },
        { parameter: "Sacherie Intérieure", value: "Doublure PE sur demande" },
        { parameter: "Poignées", value: "Sur demande" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "Sachets PP et Emballage Souple",
      category: "Emballage Souple",
      tagline: "La présentation rencontre la protection.",
      description:
        "Nos sachets PP et solutions souples répondent aux besoins où l'attrait en rayon et la protection sont essentiels.",
      applications: [
        "Produits alimentaires de détail",
        "Biens de consommation",
        "Petites pièces industrielles",
        "Sachets de semences et d'épices",
        "Packs promotionnels",
      ],
      specs: [
        { parameter: "Types de Sachets", value: "Stand-up, À soufflets, Wicketed, Plat" },
        { parameter: "Impression", value: "Héliogravure ou flexo multicouleur" },
        { parameter: "Fermetures", value: "Thermoscellage, Zip, Bouchon" },
        { parameter: "Matériaux", value: "Complexes PP, CPP, BOPP, PET" },
        { parameter: "Personnalisation", value: "Impression intégrale, fenêtre, zip" },
      ],
    },
    "pp-fabric-rolls": {
      name: "Rouleaux de Tissu PP",
      category: "Matières Premières",
      tagline: "Le substrat pour la transformation.",
      description:
        "Rouleaux continus de tissu polypropylène plat ou tubulaire pour transformateurs, en grammage 45 GSM - 240 GSM.",
      applications: [
        "Transformation et confection de sacs",
        "Fabricants d'emballages",
        "Emballage de protection",
        "Applications de doublage industriel",
      ],
      specs: [
        { parameter: "Forme", value: "Rouleaux plats / tubulaires" },
        { parameter: "Capacité", value: "Sur demande" },
        { parameter: "Enduction", value: "Laminé / Non laminé" },
        { parameter: "Largeur", value: "Sur mesure — sur demande" },
        { parameter: "Grammage (GSM)", value: "45 GSM - 240 GSM" },
        { parameter: "Longueur du Rouleau", value: "Sur mesure par commande" },
      ],
    },
    "bopp-bags": {
      name: "Sacs BOPP",
      category: "Emballage Premium",
      tagline: "Visibilité de marque et performance structurelle.",
      description:
        "Les sacs BOPP associent un tissu PP à un film BOPP haute clarté en capacité 10 kg - 50 kg et 45 GSM - 90 GSM.",
      applications: [
        "Ciment et matériaux de marque",
        "Engrais de détail",
        "Alimentation pour animaux",
        "Produits chimiques spécialisés",
        "Riz et céréales premium",
      ],
      specs: [
        { parameter: "Capacité", value: "10 kg - 50 kg" },
        { parameter: "Grammage (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Couche Externe", value: "Film laminé BOPP" },
        { parameter: "Couche Interne", value: "Substrat PP tissé" },
        { parameter: "Impression", value: "Héliogravure photo, jusqu'à 10 couleurs" },
        { parameter: "Fermetures", value: "Fond pincé, Bouche ouverte cousue" },
        { parameter: "Doublure", value: "Doublure PE sur demande" },
      ],
    },
    tarpaulins: {
      name: "Bâches (Tarpaulins)",
      category: "Housses de Protection",
      tagline: "Protection robuste en extérieur.",
      description:
        "Bâches en PE/PP tissé haute densité avec bords renforcés et stabilisation UV pour usage extérieur prolongé.",
      applications: [
        "Bâchage de camions et cargaisons",
        "Protection de chantiers",
        "Stockage agricole",
        "Couvertures industrielles",
        "Abris temporaires",
      ],
      specs: [
        { parameter: "Matériau", value: "HDPE / PP tissé laminé" },
        { parameter: "Stabilisation UV", value: "Oui — exposition extérieure prolongée" },
        { parameter: "Finition", value: "Ourlet renforcé avec œillets en aluminium" },
        { parameter: "Coutures", value: "Thermosoudées / Cousues" },
        { parameter: "Dimensions", value: "Standard et sur mesure" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "Produits HDPE / LDPE",
      category: "Produits Polyéthylène",
      tagline: "Barrières contre l'humidité et solutions souples.",
      description:
        "Sacs doublures, films rétractables, films étirables et sachets polyéthylène pour barrière à l'humidité.",
      applications: [
        "Doublures intérieures FIBC",
        "Filmage rétractable industriel",
        "Emballage barrière à l'humidité",
        "Bandage de palettes",
        "Sacs polyvalents",
      ],
      specs: [
        { parameter: "Matériaux", value: "HDPE, LDPE, LLDPE" },
        { parameter: "Produits", value: "Doublures, film rétractable, film étirable, sacs" },
        { parameter: "Épaisseur", value: "Sur demande" },
        { parameter: "Personnalisation", value: "Largeur, longueur, épaisseur, antistatique" },
      ],
    },
    geotextiles: {
      name: "Géotextiles",
      category: "Matériaux d'Infrastructure",
      tagline: "Tissu technique pour les sols sous la structure.",
      description:
        "Tissus géotextiles pour génie civil, stabilisation des sols, drainage et contrôle de l'érosion en 70 GSM - 330 GSM.",
      applications: [
        "Construction routière et autoroutière",
        "Stabilisation ferroviaire",
        "Contrôle de l'érosion des talus",
        "Drainage et centres d'enfouissement",
        "Renforcement des fondations",
      ],
      specs: [
        { parameter: "Capacité", value: "Sur demande" },
        { parameter: "Grammage (GSM)", value: "70 GSM - 330 GSM" },
        { parameter: "Construction", value: "Tissé / Non-tissé" },
        { parameter: "Conditionnement", value: "En rouleaux" },
        { parameter: "Applications", value: "Séparation, Filtration, Drainage, Renforcement" },
        { parameter: "Normes", value: "Conforme aux normes d'ingénierie applicables" },
      ],
    },
  },
  ar: {
    "fibc-jumbo-bags": {
      name: "أكياس FIBC / جامبو",
      category: "FIBC / أكياس التعبئة السائبة",
      tagline: "مصممة لتحمل أوزان الصناعة.",
      description:
        "صُممت أكياس FIBC / التعبئة السائبة لتخزين ونقل المواد الحبيبية والمساحيق بكفاءة بسعات من 500 كجم إلى 2,000 كجم وبأوزان قماش من 90 GSM - 240 GSM من البولي بروبيلين المنسوج عالي المتانة مع خيارات معتمدة من الأمم المتحدة (UN).",
      applications: [
        "الأسمنت ومواد البناء",
        "المساحيق والحبيبات الكيميائية",
        "الحبوب والبذور الزراعية",
        "التعدين والخامات المعدنية",
        "المكونات الغذائية السائبة",
      ],
      specs: [
        { parameter: "نطاق السعة", value: "500 كجم – 2,000 كجم" },
        { parameter: "وزن القماش (GSM)", value: "90 GSM - 240 GSM" },
        { parameter: "أنواع الأكياس", value: "U-panel، دائري، Baffle، حلقات زاوية" },
        { parameter: "خيارات الإغلاق", value: "فتحة تعبئة، تنورة علوية، فتح كامل" },
        { parameter: "عامل الأمان", value: "5:1 (رحلة واحدة) / 6:1 (متعدد الرحلات)" },
        { parameter: "المادة الخام", value: "راتنج PP بكر 100%" },
        { parameter: "الطلاء", value: "مغلف / غير مغلف" },
        { parameter: "شهادة UN", value: "متاحة لنقل المواد الخطرة" },
        { parameter: "مقاومة الأشعة فوق البنفسجية", value: "200–1,200 KLY (حسب المنطقة)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "أكياس البولي بروبيلين المنسوجة",
      category: "التعبئة القياسية",
      tagline: "متينة. موثوقة. توريد على نطاق واسع.",
      description:
        "تُعد أكياس البولي بروبيلين المنسوجة الركيزة الأساسية للتعبئة الصناعية بسعات 10 كجم - 100 كجم ووزن قماش 45 GSM - 90 GSM مع طباعة حتى 8 ألوان.",
      applications: [
        "الأسمدة والكيماويات الزراعية",
        "الحبوب الغذائية: الأرز، القمح، البقوليات",
        "أعلاف الحيوانات",
        "الأسمنت ومواد البناء",
        "الملح والمساحيق المعدنية",
        "الرمل والسيليكا",
      ],
      specs: [
        { parameter: "نطاق السعة", value: "10 كجم - 100 كجم" },
        { parameter: "وزن القماش (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "نوع القماش", value: "PP منسوج مسطح / أنبوبي" },
        { parameter: "التغليف", value: "مغلف BOPP / PE أو غير مغلف" },
        { parameter: "خيارات الإغلاق", value: "مخيط، قاع مضغوط، لحام حراري" },
        { parameter: "الطباعة", value: "فليكسو أو جرافيور، حتى 8 ألوان" },
        { parameter: "البطانة الداخلية", value: "بطانة PE متاحة عند الطلب" },
        { parameter: "خيارات المقابض", value: "متاحة عند الطلب" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "أكياس PP والتعبئة المرنة",
      category: "التعبئة المرنة",
      tagline: "حيث يلتقي المظهر بالحماية.",
      description:
        "توفر أكياس PP وحلول التعبئة المرنة مظهرًا متميزًا وحماية فعالة للمنتجات الغذائية والاستهلاكية والصناعية.",
      applications: [
        "المنتجات الغذائية بالتجزئة",
        "تعبئة السلع الاستهلاكية",
        "القطع الصناعية الصغيرة",
        "أكياس البذور والتوابل",
        "عبوات العينات والترويج",
      ],
      specs: [
        { parameter: "أنواع الأكياس", value: "قائمة، جانبية، معلقة، مسطحة" },
        { parameter: "الطباعة", value: "جرافيور أو فليكسو متعددة الألوان" },
        { parameter: "الإغلاق", value: "لحام حراري، سحاب، فوهة (اختياري)" },
        { parameter: "المواد", value: "رقائق PP، CPP، BOPP، PET" },
        { parameter: "التخصيص", value: "طباعة كاملة، نافذة، سحاب" },
      ],
    },
    "pp-fabric-rolls": {
      name: "لفائف قماش PP",
      category: "المواد الخام",
      tagline: "الأساس لتصنيع الأكياس.",
      description:
        "لفائف قماش بولي بروبيلين منسوج مسطح أو أنبوبي بوزن 45 GSM - 240 GSM لمصنعي الأكياس.",
      applications: [
        "تحويل وتصنيع الأكياس",
        "مصنعو التعبئة والتغليف",
        "مواد التغليف الواقية",
        "تطبيقات التبطين الصناعي",
      ],
      specs: [
        { parameter: "الشكل", value: "لفائف مسطحة / أنبوبية" },
        { parameter: "السعة", value: "عند الطلب" },
        { parameter: "الطلاء", value: "مغلف / غير مغلف" },
        { parameter: "نطاق العرض", value: "مخصص — حسب الطلب" },
        { parameter: "نطاق GSM", value: "45 GSM - 240 GSM" },
        { parameter: "طول اللفة", value: "مخصص حسب الطلب" },
      ],
    },
    "bopp-bags": {
      name: "أكياس BOPP",
      category: "التعبئة الممتازة",
      tagline: "وضوح العلامة التجارية مع الأداء الهيكلي.",
      description:
        "تجمع أكياس BOPP بين قوة البولي بروبيلين المنسوج وطبقة BOPP عالية الوضوح بسعات 10 كجم - 50 كجم و45 GSM - 90 GSM.",
      applications: [
        "الأسمنت ومنتجات البناء ذات العلامات التجارية",
        "أكياس الأسمدة بالتجزئة",
        "أغذية الحيوانات الأليفة",
        "الكيماويات المتخصصة",
        "الأرز والحبوب الممتازة",
      ],
      specs: [
        { parameter: "نطاق السعة", value: "10 كجم - 50 كجم" },
        { parameter: "وزن القماش (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "الطبقة الخارجية", value: "فيلم BOPP مغلف" },
        { parameter: "الطبقة الداخلية", value: "نسيج PP منسوج" },
        { parameter: "الطباعة", value: "روتوجرافيور بجودة فوتوغرافية حتى 10 ألوان" },
        { parameter: "خيارات الإغلاق", value: "قاع مضغوط، فم مفتوح مخيط" },
        { parameter: "البطانة الداخلية", value: "بطانة PE متاحة عند الطلب" },
      ],
    },
    tarpaulins: {
      name: "الأغطية المشمعة (Tarpaulins)",
      category: "أغطية الحماية",
      tagline: "حماية شديدة التحمل للبيئات المكشوفة.",
      description:
        "أغطية من البولي إيثيلين أو البولي بروبيلين المنسوج عالي الكثافة بحواف مقواة ومقاومة للأشعة فوق البنفسجية.",
      applications: [
        "تغطية الشاحنات والبضائع",
        "حماية مواقع البناء",
        "تخزين المحاصيل الزراعية",
        "أغطية الساحات الصناعية",
        "ملاجئ مؤقتة وأغطية أرضية",
      ],
      specs: [
        { parameter: "المادة", value: "HDPE / PP منسوج مغلف" },
        { parameter: "مقاومة UV", value: "نعم — للاستخدام الخارجي الطويل" },
        { parameter: "تشطيب الحواف", value: "حواف مقواة بحلقات ألومنيوم" },
        { parameter: "نوع اللحام", value: "لحام حراري / مخيط" },
        { parameter: "المقاسات", value: "قياسية ومخصصة" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "منتجات HDPE / LDPE",
      category: "منتجات البولي إيثيلين",
      tagline: "حواجز للرطوبة وحلول مرنة.",
      description:
        "تشمل أكياس التبطين وأفلام الانكماش والتغليف الممتد لحماية المنتجات من الرطوبة.",
      applications: [
        "بطانات داخلية لأكياس FIBC",
        "التغليف الحراري الصناعي",
        "تعبئة مقاومة للرطوبة",
        "تغليف المنصات",
        "أكياس متعددة الاستخدامات",
      ],
      specs: [
        { parameter: "المواد", value: "HDPE، LDPE، LLDPE" },
        { parameter: "المنتجات", value: "بطانات، أفلام انكماش، لفائف تمدد، أكياس" },
        { parameter: "السماكة", value: "متاحة عند الطلب" },
        { parameter: "التخصيص", value: "العرض، الطول، السماكة، مضاد للكهرباء الساكنة" },
      ],
    },
    geotextiles: {
      name: "المنسوجات الأرضية (Geotextiles)",
      category: "مواد البنية التحتية",
      tagline: "نسيج هندسي للأرض تحت المنشآت.",
      description:
        "أقمشة جيوتكستايل للهندسة المدنية وتثبيت التربة والصرف الصحي ومكافحة التآكل بوزن 70 GSM - 330 GSM.",
      applications: [
        "إنشاء الطرق والطرق السريعة",
        "تثبيت مسارات السكك الحديدية",
        "مكافحة تآكل المنحدرات",
        "أنظمة الصرف ومكبات النفايات",
        "تقوية الأساسات",
      ],
      specs: [
        { parameter: "السعة", value: "عند الطلب" },
        { parameter: "نطاق GSM", value: "70 GSM - 330 GSM" },
        { parameter: "البنية", value: "منسوج / غير منسوج" },
        { parameter: "شكل التوريد", value: "لفائف" },
        { parameter: "التطبيقات", value: "الفصل، الترشيح، الصرف، التقوية" },
        { parameter: "المعايير", value: "مطابق للمعايير الهندسية المعمول بها" },
      ],
    },
  },
  pt: {
    "fibc-jumbo-bags": {
      name: "FIBC / Big Bags",
      category: "FIBC / Sacos a Granel",
      tagline: "Projetados para o peso da indústria.",
      description:
        "Nossos FIBC / Sacos a Granel são projetados para o armazenamento e transporte eficiente de materiais granulares e em pó de 500 kg a 2.000 kg em gramaturas de 90 GSM - 240 GSM.",
      applications: [
        "Cimento e materiais de construção",
        "Pós e grânulos químicos",
        "Grãos e sementes agrícolas",
        "Mineração e minérios",
        "Ingredientes alimentícios a granel",
      ],
      specs: [
        { parameter: "Faixa de Capacidade", value: "500 kg – 2,000 kg" },
        { parameter: "Gramatura (GSM)", value: "90 GSM - 240 GSM" },
        { parameter: "Tipos de Saco", value: "Painel em U, Circular, Baffle, Alça cruzada" },
        { parameter: "Fechamentos", value: "Válvula, Saia superior, Boca aberta" },
        { parameter: "Fator de Segurança", value: "5:1 (Uso único) / 6:1 (Multiuso)" },
        { parameter: "Matéria-Prima", value: "Resina PP 100% Virgem" },
        { parameter: "Revestimento", value: "Laminado / Sem laminação" },
        { parameter: "Certificação UN", value: "Disponível para cargas perigosas" },
        { parameter: "Estabilização UV", value: "200–1.200 KLY (conforme região)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "Sacos e Sacarias de PP",
      category: "Embalagem Padrão",
      tagline: "Duráveis. Confiáveis. Em grande escala.",
      description:
        "Sacos tecidos de polipropileno com capacidade de 10 kg - 100 kg, 45 GSM - 90 GSM e impressão de até 8 cores.",
      applications: [
        "Fertilizantes e agroquímicos",
        "Grãos: arroz, trigo, leguminosas",
        "Ração animal",
        "Cimento e agregados",
        "Sal e pós minerais",
        "Areia e sílica",
      ],
      specs: [
        { parameter: "Faixa de Capacidade", value: "10 kg - 100 kg" },
        { parameter: "Gramatura (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Tipo de Tecido", value: "PP tecido plano / tubular" },
        { parameter: "Laminação", value: "Laminado BOPP / PE ou sem laminação" },
        { parameter: "Fechamentos", value: "Boca aberta costurada, Fundo pinch, Selagem térmica" },
        { parameter: "Impressão", value: "Flexográfica ou rotogravura, até 8 cores" },
        { parameter: "Forro Interno", value: "Forro PE sob consulta" },
        { parameter: "Alças", value: "Sob consulta" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "Sacos PP e Embalagem Flexível",
      category: "Embalagem Flexível",
      tagline: "Apresentação aliada à proteção.",
      description:
        "Soluções flexíveis e pouches em PP para alimentos, bens de consumo e componentes industriais.",
      applications: [
        "Alimentos para varejo",
        "Bens de consumo",
        "Pequenas peças industriais",
        "Sementes e especiarias",
        "Embalagens promocionais",
      ],
      specs: [
        { parameter: "Tipos", value: "Stand-up, Sanfonado, Wicketed, Plano" },
        { parameter: "Impressão", value: "Rotogravura ou flexo multicor" },
        { parameter: "Fechamentos", value: "Selagem térmica, Zíper, Bico (opcional)" },
        { parameter: "Materiais", value: "Laminados PP, CPP, BOPP, PET" },
        { parameter: "Personalização", value: "Impressão total, visor, zíper" },
      ],
    },
    "pp-fabric-rolls": {
      name: "Bobinas de Tecido PP",
      category: "Matérias-Primas",
      tagline: "A base para fabricação.",
      description:
        "Bobinas contínuas de tecido de polipropileno plano ou tubular em 45 GSM - 240 GSM para convertedores.",
      applications: [
        "Conversão e fabricação de sacos",
        "Fabricantes de embalagens",
        "Envoltório protetor",
        "Revestimentos industriais",
      ],
      specs: [
        { parameter: "Formato", value: "Bobinas planas / tubulares" },
        { parameter: "Capacidade", value: "Sob consulta" },
        { parameter: "Revestimento", value: "Laminado / Sem laminação" },
        { parameter: "Largura", value: "Personalizada — sob consulta" },
        { parameter: "Faixa GSM", value: "45 GSM - 240 GSM" },
        { parameter: "Comprimento", value: "Personalizado por pedido" },
      ],
    },
    "bopp-bags": {
      name: "Sacos BOPP",
      category: "Embalagem Premium",
      tagline: "Visibilidade de marca e desempenho estrutural.",
      description:
        "Sacos BOPP com capacidade de 10 kg - 50 kg e 45 GSM - 90 GSM combinando tecido PP e filme BOPP de alta definição.",
      applications: [
        "Cimento e construção de marca",
        "Fertilizantes para varejo",
        "Ração para pets",
        "Químicos especiais",
        "Arroz e grãos premium",
      ],
      specs: [
        { parameter: "Faixa de Capacidade", value: "10 kg - 50 kg" },
        { parameter: "Gramatura (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Camada Externa", value: "Filme laminado BOPP" },
        { parameter: "Camada Interna", value: "Substrato tecido PP" },
        { parameter: "Impressão", value: "Rotogravura fotográfica, até 10 cores" },
        { parameter: "Fechamentos", value: "Fundo pinch, Boca aberta costurada" },
        { parameter: "Forro Interno", value: "Forro PE sob consulta" },
      ],
    },
    tarpaulins: {
      name: "Lonas (Tarpaulins)",
      category: "Coberturas Protetoras",
      tagline: "Proteção pesada para ambientes expostos.",
      description:
        "Lonas em polietileno ou polipropileno tecido de alta densidade com bordas reforçadas e proteção UV.",
      applications: [
        "Cobertura de caminhões e cargas",
        "Proteção de obras",
        "Armazenamento agrícola",
        "Pátios industriais",
        "Coberturas temporárias",
      ],
      specs: [
        { parameter: "Material", value: "HDPE / PP tecido laminado" },
        { parameter: "Estabilização UV", value: "Sim — exposição externa prolongada" },
        { parameter: "Acabamento", value: "Bainha reforçada com ilhoses de alumínio" },
        { parameter: "Costura", value: "Termossoldada / Costurada" },
        { parameter: "Tamanhos", value: "Padrão e sob medida" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "Produtos HDPE / LDPE",
      category: "Produtos de Polietileno",
      tagline: "Barreiras contra umidade e soluções flexíveis.",
      description:
        "Sacos forro, filmes termoencolhíveis, stretch e sacos plásticos para barreira contra umidade.",
      applications: [
        "Forros internos para FIBC",
        "Embalagem termoencolhível industrial",
        "Barreira contra umidade",
        "Envolvimento de paletes",
        "Sacos de uso geral",
      ],
      specs: [
        { parameter: "Materiais", value: "HDPE, LDPE, LLDPE" },
        { parameter: "Produtos", value: "Forros, filme shrink, stretch, sacos" },
        { parameter: "Espessura", value: "Sob consulta" },
        { parameter: "Personalização", value: "Largura, comprimento, espessura, antiestático" },
      ],
    },
    geotextiles: {
      name: "Geotêxteis",
      category: "Materiais de Infraestrutura",
      tagline: "Tecido técnico para o solo sob a estrutura.",
      description:
        "Tecidos geotêxteis para engenharia civil, estabilização de solo, drenagem e controle de erosão em 70 GSM - 330 GSM.",
      applications: [
        "Construção rodoviária",
        "Estabilização ferroviária",
        "Controle de erosão em taludes",
        "Drenagem e aterros",
        "Reforço de fundações",
      ],
      specs: [
        { parameter: "Capacidade", value: "Sob consulta" },
        { parameter: "Faixa GSM", value: "70 GSM - 330 GSM" },
        { parameter: "Construção", value: "Tecido / Não tecido" },
        { parameter: "Fornecimento", value: "Em bobinas" },
        { parameter: "Aplicações", value: "Separação, Filtração, Drenagem, Reforço" },
        { parameter: "Normas", value: "Conforme normas de engenharia aplicáveis" },
      ],
    },
  },
  ru: {
    "fibc-jumbo-bags": {
      name: "МКР / Биг-бэги (FIBC)",
      category: "FIBC / Мягкие контейнеры",
      tagline: "Созданы для промышленных нагрузок.",
      description:
        "Наши МКР / мягкие контейнеры FIBC предназначены для хранения и перевозки сыпучих материалов грузоподъёмностью от 500 кг до 2 000 кг и плотностью ткани 90 GSM - 240 GSM, включая сертифицированные ООН (UN) варианты.",
      applications: [
        "Цемент и строительные материалы",
        "Химические порошки и гранулы",
        "Сельскохозяйственное зерно и семена",
        "Горнодобывающая отрасль и руды",
        "Пищевые сыпучие ингредиенты",
      ],
      specs: [
        { parameter: "Грузоподъёмность", value: "500 кг – 2,000 кг" },
        { parameter: "Плотность ткани (GSM)", value: "90 GSM - 240 GSM" },
        { parameter: "Типы контейнеров", value: "U-панель, Круговой, Со вставками, Кросс-корнер" },
        { parameter: "Верх / Низ", value: "Клапан, Сборка, Открытый верх" },
        { parameter: "Коэффициент запаса", value: "5:1 (Одноразовый) / 6:1 (Многоразовый)" },
        { parameter: "Сырьё", value: "100% первичный полипропилен (PP)" },
        { parameter: "Ламинация", value: "Ламинированный / Неламинированный" },
        { parameter: "Сертификация UN", value: "Доступна для опасных грузов" },
        { parameter: "УФ-стабилизация", value: "200–1 200 KLY (по региону)" },
      ],
    },
    "pp-woven-sacks-bags": {
      name: "Полипропиленовые тканые мешки",
      category: "Стандартная упаковка",
      tagline: "Прочные. Надёжные. Промышленные объёмы.",
      description:
        "Полипропиленовые тканые мешки грузоподъёмностью 10 кг - 100 кг, плотностью 45 GSM - 90 GSM и печатью до 8 цветов.",
      applications: [
        "Удобрения и агрохимия",
        "Зерновые: рис, пшеница, бобовые",
        "Комбикорма для животных",
        "Цемент и сухие смеси",
        "Соль и минеральные порошки",
        "Песок и кремнезём",
      ],
      specs: [
        { parameter: "Грузоподъёмность", value: "10 кг - 100 кг" },
        { parameter: "Плотность ткани (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Тип ткани", value: "Плоская / рукавная ткань PP" },
        { parameter: "Ламинация", value: "BOPP / PE ламинация или без неё" },
        { parameter: "Закрытие", value: "Прошивка, Пинч-дно, Термосварка" },
        { parameter: "Печать", value: "Флексо или глубокая печать, до 8 цветов" },
        { parameter: "Вкладыш", value: "ПЭ-вкладыш по запросу" },
        { parameter: "Ручки", value: "По запросу" },
      ],
    },
    "pp-pouches-flexible-packaging": {
      name: "PP пакеты и гибкая упаковка",
      category: "Гибкая упаковка",
      tagline: "Презентабельность и защита.",
      description:
        "Лёгкие пакеты и гибкая упаковка для пищевых продуктов, потребительских товаров и промышленных деталей.",
      applications: [
        "Розничные пищевые продукты",
        "Потребительские товары",
        "Мелкие промышленные детали",
        "Пакеты для семян и специй",
        "Промо-упаковка",
      ],
      specs: [
        { parameter: "Типы пакетов", value: "Дой-пак, С фальцами, Викет, Плоские" },
        { parameter: "Печать", value: "Глубокая или флексопечать" },
        { parameter: "Застёжки", value: "Термосварка, Зип-лок, Штуцер" },
        { parameter: "Материалы", value: "Ламинаты PP, CPP, BOPP, PET" },
        { parameter: "Индивидуализация", value: "Полноцветная печать, окно, зип" },
      ],
    },
    "pp-fabric-rolls": {
      name: "Рулоны ткани PP",
      category: "Сырьевые материалы",
      tagline: "Основа для дальнейшего пошива.",
      description:
        "Плоская или рукавная полипропиленовая ткань в рулонах плотностью 45 GSM - 240 GSM для производителей упаковки.",
      applications: [
        "Пошив мешков и контейнеров",
        "Производители упаковки",
        "Защитная обёртка",
        "Промышленная выстилка",
      ],
      specs: [
        { parameter: "Форма", value: "Плоские / рукавные рулоны" },
        { parameter: "Грузоподъёмность", value: "По запросу" },
        { parameter: "Покрытие", value: "Ламинированное / Неламинированное" },
        { parameter: "Ширина", value: "По заказу — по запросу" },
        { parameter: "Плотность (GSM)", value: "45 GSM - 240 GSM" },
        { parameter: "Длина рулона", value: "По заказу" },
      ],
    },
    "bopp-bags": {
      name: "Мешки BOPP",
      category: "Премиум-упаковка",
      tagline: "Яркий бренд и высокая прочность.",
      description:
        "Мешки BOPP грузоподъёмностью 10 кг - 50 кг и плотностью 45 GSM - 90 GSM сочетают тканую основу PP с фотопечатью на плёнке BOPP.",
      applications: [
        "Брендированный цемент",
        "Удобрения для розницы",
        "Корма для животных",
        "Специальная химия",
        "Рис и премиальное зерно",
      ],
      specs: [
        { parameter: "Грузоподъёмность", value: "10 кг - 50 кг" },
        { parameter: "Плотность ткани (GSM)", value: "45 GSM - 90 GSM" },
        { parameter: "Внешний слой", value: "Ламинированная плёнка BOPP" },
        { parameter: "Внутренний слой", value: "Тканая основа PP" },
        { parameter: "Печать", value: "Ротогравюра до 10 цветов" },
        { parameter: "Закрытие", value: "Пинч-дно, Открытый верх" },
        { parameter: "Вкладыш", value: "ПЭ-вкладыш по запросу" },
      ],
    },
    tarpaulins: {
      name: "Тенты (Тарпаулин)",
      category: "Защитные покрытия",
      tagline: "Надёжная защита на открытом воздухе.",
      description:
        "Прочные тенты из ламинированного полиэтилена или полипропилена с усиленными краями и УФ-стабилизацией.",
      applications: [
        "Укрытие грузовиков и грузов",
        "Защита строительных площадок",
        "Сельскохозяйственное хранение",
        "Промышленные площадки",
        "Временные навесы",
      ],
      specs: [
        { parameter: "Материал", value: "Тканый ламинированный HDPE / PP" },
        { parameter: "УФ-стабилизация", value: "Да — для длительной эксплуатации" },
        { parameter: "Края", value: "Усиленный край с алюминиевыми люверсами" },
        { parameter: "Швы", value: "Термосварные / Прошитые" },
        { parameter: "Размеры", value: "Стандартные и на заказ" },
      ],
    },
    "hdpe-ldpe-products": {
      name: "Продукция HDPE / LDPE",
      category: "Полиэтиленовая продукция",
      tagline: "Влагозащитные барьеры и гибкие решения.",
      description:
        "Вкладыши, термоусадочные и стрейч-плёнки, полиэтиленовые пакеты для защиты от влаги.",
      applications: [
        "Внутренние вкладыши для МКР",
        "Промышленная термоусадка",
        "Влагозащитная упаковка",
        "Паллетная стрейч-упаковка",
        "Универсальные пакеты",
      ],
      specs: [
        { parameter: "Материалы", value: "HDPE, LDPE, LLDPE" },
        { parameter: "Продукция", value: "Вкладыши, термоусадка, стрейч, пакеты" },
        { parameter: "Толщина", value: "По запросу" },
        { parameter: "Индивидуализация", value: "Ширина, длина, толщина, антистатик" },
      ],
    },
    geotextiles: {
      name: "Геотекстиль",
      category: "Инфраструктурные материалы",
      tagline: "Инженерный материал для основания конструкций.",
      description:
        "Геотекстильные полотна для дорожного строительства, дренажа и укрепления грунтов плотностью 70 GSM - 330 GSM.",
      applications: [
        "Дорожное строительство",
        "Укрепление железнодорожных насыпей",
        "Защита откосов от эрозии",
        "Дренажные системы и полигоны",
        "Армирование оснований",
      ],
      specs: [
        { parameter: "Грузоподъёмность", value: "По запросу" },
        { parameter: "Плотность (GSM)", value: "70 GSM - 330 GSM" },
        { parameter: "Тип", value: "Тканый / Нетканый" },
        { parameter: "Форма поставки", value: "В рулонах" },
        { parameter: "Применение", value: "Разделение, Фильтрация, Дренаж, Армирование" },
        { parameter: "Стандарты", value: "Соответствует инженерным стандартам" },
      ],
    },
  },
};

const INDUSTRY_TRANSLATIONS: Record<
  Exclude<Language, "en">,
  Record<string, LocalizedIndustryOverride>
> = {
  hi: {
    agriculture: {
      name: "कृषि",
      description:
        "बीज, उर्वरक, पशु आहार और कटाई की उपज के लिए टिकाऊ पैकेजिंग समाधान। हमारे बुने हुए बोरे और FIBC बैग विभिन्न जलवायु परिस्थितियों में सुरक्षा प्रदान करते हैं।",
      requirements:
        "कृषि पैकेजिंग को नमी, UV और कठिन हैंडलिंग का सामना करना होता है। अनाज के लिए सांस लेने योग्य और उर्वरकों के लिए लैमिनेटेड विकल्प उपयुक्त हैं।",
    },
    cement: {
      name: "सीमेंट",
      description:
        "सीमेंट और निर्माण सामग्री के लिए उच्च-शक्ति, नमी-प्रतिरोधी बैग। ब्लॉक-बॉटम और पिंच-बॉटम विन्यास में प्रीमियम BOPP प्रिंट के साथ उपलब्ध।",
      requirements:
        "सीमेंट पैकेजिंग को उच्च बर्स्ट स्ट्रेंथ, सीम अखंडता और नमी प्रतिरोध की आवश्यकता होती है।",
    },
    chemicals: {
      name: "उर्वरक / रसायन",
      description:
        "उर्वरकों, रासायनिक पाउडर, दानों और खतरनाक सामग्री के लिए सुरक्षित पैकेजिंग। हमारे FIBC बैग में UN-प्रमाणित और PE लाइनर विकल्प शामिल हैं।",
      requirements:
        "उर्वरक और रासायनिक पैकेजिंग में रासायनिक अनुकूलता, बैरियर अखंडता और वर्गीकृत सामग्री के लिए UN प्रमाणन आवश्यक है।",
    },
    "food-grains": {
      name: "खाद्यान्न",
      description:
        "चावल, गेहूँ, दालें, चीनी और अन्य अनाजों के लिए फूड-सेफ पैकेजिंग।",
      requirements:
        "खाद्य-ग्रेड पैकेजिंग स्वच्छ परिस्थितियों में फूड-कॉन्टैक्ट रेज़िन से निर्मित होनी चाहिए।",
    },
    mining: {
      name: "खनन",
      description:
        "खनिज अयस्कों, एग्रीगेट्स और औद्योगिक पाउडर के लिए भारी-भरकम बल्क कंटेनर और बोरे।",
      requirements:
        "खनन में उच्च भार और मज़बूत लूप निर्माण वाले FIBC बैग आवश्यक होते हैं।",
    },
    construction: {
      name: "निर्माण",
      description:
        "निर्माण स्थलों, बुनियादी ढाँचे और सिविल इंजीनियरिंग के लिए पैकेजिंग और जियोटेक्सटाइल्स।",
      requirements:
        "निर्माण स्थलों को UV प्रतिरोधी और यांत्रिक तनाव सहने वाली पैकेजिंग की आवश्यकता होती है।",
    },
  },
  es: {
    agriculture: {
      name: "Agricultura",
      description:
        "Soluciones de embalaje duraderas para semillas, fertilizantes, alimentos para animales y cosechas.",
      requirements:
        "El embalaje agrícola debe gestionar la humedad, la exposición UV y la manipulación exigente.",
    },
    cement: {
      name: "Cemento",
      description:
        "Sacos de alta resistencia y barrera contra humedad para cemento y materiales de construcción.",
      requirements:
        "El embalaje de cemento exige alta resistencia al estallido, costuras seguras y resistencia a la humedad.",
    },
    chemicals: {
      name: "Fertilizantes / Químicos",
      description:
        "Embalaje seguro para fertilizantes, polvos químicos y materiales peligrosos, con opciones certificadas UN y forros PE.",
      requirements:
        "Requiere compatibilidad química, integridad de barrera y certificación UN para materiales regulados.",
    },
    "food-grains": {
      name: "Granos Alimentarios",
      description:
        "Embalaje apto para alimentos como arroz, trigo, legumbres y azúcar.",
      requirements:
        "Fabricado en condiciones limpias con resinas aptas para contacto alimentario.",
    },
    mining: {
      name: "Minería",
      description:
        "Contenedores y sacos de uso pesado para minerales, áridos y polvos industriales.",
      requirements:
        "Exige altos factores de seguridad y cierres antipolvo para cargas abrasivas.",
    },
    construction: {
      name: "Construcción",
      description:
        "Embalaje y tejidos técnicos para obras, infraestructura e ingeniería civil.",
      requirements:
        "Requiere resistencia a la intemperie, radiación UV y esfuerzo mecánico.",
    },
  },
  fr: {
    agriculture: {
      name: "Agriculture",
      description:
        "Solutions d'emballage durables pour semences, engrais, alimentation animale et récoltes.",
      requirements:
        "L'emballage agricole doit gérer l'humidité, les UV et la manutention intensive.",
    },
    cement: {
      name: "Ciment",
      description:
        "Sacs haute résistance et étanches à l'humidité pour ciment et matériaux de construction.",
      requirements:
        "Exige une forte résistance à l'éclatement, des coutures fiables et une protection contre l'humidité.",
    },
    chemicals: {
      name: "Engrais / Chimie",
      description:
        "Emballage sûr pour engrais, poudres chimiques et matières dangereuses, avec options certifiées UN.",
      requirements:
        "Nécessite compatibilité chimique, étanchéité et certification UN selon les matières.",
    },
    "food-grains": {
      name: "Céréales Alimentaires",
      description:
        "Emballage alimentaire pour riz, blé, légumineuses et sucre.",
      requirements:
        "Fabriqué dans des conditions propres avec des résines de qualité alimentaire.",
    },
    mining: {
      name: "Mines",
      description:
        "Grands sacs et conteneurs robustes pour minerais, granulats et poudres minérales.",
      requirements:
        "Exige des sangles renforcées et des coutures anti-poussière.",
    },
    construction: {
      name: "Construction",
      description:
        "Emballages et textiles techniques pour chantiers et génie civil.",
      requirements:
        "Résistance aux UV, aux intempéries et aux contraintes mécaniques.",
    },
  },
  ar: {
    agriculture: {
      name: "الزراعة",
      description:
        "حلول تعبئة متينة للبذور والأسمدة والأعلاف والمحاصيل الزراعية.",
      requirements:
        "تتطلب التعبئة الزراعية مقاومة الرطوبة والأشعة فوق البنفسجية والمناولة الشاقة.",
    },
    cement: {
      name: "الأسمنت",
      description:
        "أكياس عالية القوة ومقاومة للرطوبة للأسمنت ومواد البناء.",
      requirements:
        "تتطلب تعبئة الأسمنت قوة تحمل عالية وسلامة الدرزات ومقاومة الرطوبة.",
    },
    chemicals: {
      name: "الأسمدة / الكيماويات",
      description:
        "تعبئة آمنة للأسمدة والمساحيق الكيميائية والمواد الخطرة مع خيارات معتمدة من الأمم المتحدة.",
      requirements:
        "تتطلب توافقًا كيميائيًا وحواجز محكمة وشهادات UN للمواد المنظمة.",
    },
    "food-grains": {
      name: "الحبوب الغذائية",
      description:
        "تعبئة آمنة للأغذية مثل الأرز والقمح والبقوليات والسكر.",
      requirements:
        "تُصنع في ظروف نظيفة باستخدام راتنجات صالحة لملامسة الغذاء.",
    },
    mining: {
      name: "التعدين",
      description:
        "حاويات وأكياس شديدة التحمل للخامات المعدنية والركام.",
      requirements:
        "تتطلب عوامل أمان عالية وإغلاقًا مانعًا لتسرب الغبار.",
    },
    construction: {
      name: "البناء والتشييد",
      description:
        "حلول تعبئة وأقمشة تقنية لمواقع البناء والبنية التحتية.",
      requirements:
        "تتطلب مقاومة التعرض الخارجي والأشعة فوق البنفسجية والإجهاد الميكانيكي.",
    },
  },
  pt: {
    agriculture: {
      name: "Agricultura",
      description:
        "Embalagens duráveis para sementes, fertilizantes, ração animal e colheitas.",
      requirements:
        "Deve resistir à umidade, exposição UV e manuseio intenso.",
    },
    cement: {
      name: "Cimento",
      description:
        "Sacos de alta resistência e barreira à umidade para cimento e materiais de construção.",
      requirements:
        "Exige alta resistência ao estouro, costuras seguras e proteção contra umidade.",
    },
    chemicals: {
      name: "Fertilizantes / Químicos",
      description:
        "Embalagem segura para fertilizantes, pós químicos e cargas perigosas, com opções UN.",
      requirements:
        "Exige compatibilidade química, barreira íntegra e certificação UN quando aplicável.",
    },
    "food-grains": {
      name: "Grãos Alimentícios",
      description:
        "Embalagens próprias para alimentos como arroz, trigo, leguminosas e açúcar.",
      requirements:
        "Fabricadas sob condições limpas com resinas de grau alimentício.",
    },
    mining: {
      name: "Mineração",
      description:
        "Contentores e sacos pesados para minérios, agregados e pós minerais.",
      requirements:
        "Exige alto fator de segurança e costura à prova de poeira.",
    },
    construction: {
      name: "Construção",
      description:
        "Embalagens e tecidos técnicos para obras, infraestrutura e engenharia civil.",
      requirements:
        "Resistência à exposição externa, radiação UV e esforço mecânico.",
    },
  },
  ru: {
    agriculture: {
      name: "Сельское хозяйство",
      description:
        "Прочная упаковка для семян, удобрений, кормов и собранного урожая.",
      requirements:
        "Должна защищать от влаги, УФ-излучения и выдерживать интенсивную погрузку.",
    },
    cement: {
      name: "Цемент",
      description:
        "Высокопрочные влагостойкие мешки для цемента и строительных смесей.",
      requirements:
        "Требуется высокая прочность на разрыв, надёжные швы и защита от влаги.",
    },
    chemicals: {
      name: "Удобрения / Химия",
      description:
        "Безопасная упаковка для удобрений, химических порошков и опасных грузов, включая варианты UN.",
      requirements:
        "Требуется химическая стойкость, герметичность и сертификация UN при необходимости.",
    },
    "food-grains": {
      name: "Зерновые культуры",
      description:
        "Пищевая упаковка для риса, пшеницы, бобовых и сахара.",
      requirements:
        "Производится в чистых условиях из пищевого сырья.",
    },
    mining: {
      name: "Горнодобыча",
      description:
        "Сверхпрочные контейнеры и мешки для руд, минералов и заполнителей.",
      requirements:
        "Необходимы усиленные стропы и пыленепроницаемые швы.",
    },
    construction: {
      name: "Строительство",
      description:
        "Упаковка и технические ткани для строек и инфраструктурных объектов.",
      requirements:
        "Стойкость к УФ-излучению, осадкам и механическим нагрузкам.",
    },
  },
};

export function getLocalizedProducts(language: Language): Product[] {
  if (language === "en") return products;
  const map = PRODUCT_TRANSLATIONS[language];
  return products.map((p) => {
    const override = map?.[p.slug];
    return override ? { ...p, ...override } : p;
  });
}

export function getLocalizedProduct(
  slug: string,
  language: Language
): Product | undefined {
  const base = products.find((p) => p.slug === slug);
  if (!base) return undefined;
  if (language === "en") return base;
  const override = PRODUCT_TRANSLATIONS[language]?.[slug];
  return override ? { ...base, ...override } : base;
}

export function getLocalizedRelatedProducts(
  slug: string,
  language: Language
): Product[] {
  const base = products.find((p) => p.slug === slug);
  if (!base) return [];
  return base.relatedSlugs
    .map((s) => getLocalizedProduct(s, language))
    .filter(Boolean) as Product[];
}

export function getLocalizedIndustries(language: Language): Industry[] {
  if (language === "en") return industries;
  const map = INDUSTRY_TRANSLATIONS[language];
  return industries.map((ind) => {
    const override = map?.[ind.slug];
    return override ? { ...ind, ...override } : ind;
  });
}
