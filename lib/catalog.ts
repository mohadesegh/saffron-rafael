import {collectionProductPrimaryImages} from './product-media';

export type Product={id:string;name:string;weight:string;price:number;currency:string;variantId:string;availableForSale:boolean;image:string;description:string};
export const products:Product[]=[
 {id:'saffron-1g',name:'Persian Saffron',weight:'1 g',price:75000,currency:'TRY',variantId:'',availableForSale:true,image:collectionProductPrimaryImages[0],description:'One gram of Persian saffron.'},
 {id:'saffron-2g',name:'Persian Saffron',weight:'2 g',price:120000,currency:'TRY',variantId:'',availableForSale:true,image:collectionProductPrimaryImages[1],description:'Two grams of Persian saffron.'},
 {id:'saffron-3g',name:'Persian Saffron',weight:'3 g',price:180000,currency:'TRY',variantId:'',availableForSale:true,image:collectionProductPrimaryImages[2],description:'Three grams of Persian saffron.'},
];
export const money=(cents:number,locale='en',currency='EUR')=>new Intl.NumberFormat(locale,{style:'currency',currency}).format(cents/100);
export function convertPrice(cents:number,sourceCurrency:string,targetCurrency:string,rates:Record<string,number>){
 const sourceRate=sourceCurrency==='EUR'?1:rates[sourceCurrency];
 const targetRate=targetCurrency==='EUR'?1:rates[targetCurrency];
 if(!sourceRate||!targetRate)throw new Error('A required exchange rate is unavailable.');
 return Math.round(cents*targetRate/sourceRate);
}
export const locales=['en','es','tr','de','fr','it','ru','zh'] as const;
export type Locale=(typeof locales)[number];
export function isLocale(value:string):value is Locale{return locales.some(l=>l===value)}
export const currencyByLocale:Record<Locale,string>={en:'USD',es:'EUR',tr:'TRY',de:'EUR',fr:'EUR',it:'EUR',ru:'RUB',zh:'CNY'};
export const localeNames:Record<Locale,string>={en:'English',es:'Español',tr:'Türkçe',de:'Deutsch',fr:'Français',it:'Italiano',ru:'Русский',zh:'中文'};
type StoreCopy={shop:string;story:string;wholesale:string;bag:string;hero:string;sub:string;add:string;checkout:string;changeLanguage:string;mainNavigation:string;openNavigation:string;closeNavigation:string;items:string};
export const copy:Record<Locale,StoreCopy>={
 en:{shop:'Collection',story:'Our origins',wholesale:'Wholesale',bag:'Bag',hero:'From soil to gold.',sub:'The golden essence of Persia.',add:'Add to bag',checkout:'Checkout',changeLanguage:'Change language',mainNavigation:'Main navigation',openNavigation:'Open navigation',closeNavigation:'Close navigation',items:'items'},
 es:{shop:'Colección',story:'Nuestros orígenes',wholesale:'Venta al por mayor',bag:'Bolsa',hero:'De la tierra al oro.',sub:'La esencia dorada de Persia.',add:'Añadir a la bolsa',checkout:'Finalizar compra',changeLanguage:'Cambiar idioma',mainNavigation:'Navegación principal',openNavigation:'Abrir navegación',closeNavigation:'Cerrar navegación',items:'artículos'},
 tr:{shop:'Koleksiyon',story:'Kökenimiz',wholesale:'Toptan satış',bag:'Sepet',hero:'Topraktan altına.',sub:'İran’ın altın özü.',add:'Sepete ekle',checkout:'Ödeme',changeLanguage:'Dili değiştir',mainNavigation:'Ana menü',openNavigation:'Menüyü aç',closeNavigation:'Menüyü kapat',items:'ürün'},
 de:{shop:'Kollektion',story:'Unsere Herkunft',wholesale:'Großhandel',bag:'Warenkorb',hero:'Von der Erde zum Gold.',sub:'Die goldene Essenz Persiens.',add:'In den Warenkorb',checkout:'Zur Kasse',changeLanguage:'Sprache ändern',mainNavigation:'Hauptnavigation',openNavigation:'Navigation öffnen',closeNavigation:'Navigation schließen',items:'Artikel'},
 fr:{shop:'Collection',story:'Nos origines',wholesale:'Vente en gros',bag:'Panier',hero:'De la terre à l’or.',sub:'L’essence dorée de la Perse.',add:'Ajouter au panier',checkout:'Commander',changeLanguage:'Changer de langue',mainNavigation:'Navigation principale',openNavigation:'Ouvrir la navigation',closeNavigation:'Fermer la navigation',items:'articles'},
 it:{shop:'Collezione',story:'Le origini',wholesale:'Ingrosso',bag:'Carrello',hero:'Dalla terra all’oro.',sub:'L’essenza dorata della Persia.',add:'Aggiungi al carrello',checkout:'Pagamento',changeLanguage:'Cambia lingua',mainNavigation:'Navigazione principale',openNavigation:'Apri navigazione',closeNavigation:'Chiudi navigazione',items:'articoli'},
 ru:{shop:'Коллекция',story:'Наше происхождение',wholesale:'Оптовым клиентам',bag:'Корзина',hero:'От земли к золоту.',sub:'Золотая сущность Персии.',add:'Добавить в корзину',checkout:'Оформить заказ',changeLanguage:'Изменить язык',mainNavigation:'Основная навигация',openNavigation:'Открыть меню',closeNavigation:'Закрыть меню',items:'товаров'},
 zh:{shop:'典藏系列',story:'我们的起源',wholesale:'批发合作',bag:'购物袋',hero:'从大地到金色臻品。',sub:'源自波斯的金色精粹。',add:'加入购物袋',checkout:'结账',changeLanguage:'切换语言',mainNavigation:'主导航',openNavigation:'打开导航',closeNavigation:'关闭导航',items:'件商品'},
};

const interfaceEnglish={
 skip:'Skip to content',closeBag:'Close bag',emptyBag:'Your bag is empty.',emptyBagBody:'Discover the collection and choose your saffron ritual.',exploreCollection:'Explore collection',removeOne:'Remove one',addOne:'Add one',subtotal:'Subtotal',shipping:'Shipping and taxes are calculated securely by Shopify.',viewBag:'View full bag',added:'Added to bag',soldOut:'Sold out',quantity:'Quantity',remove:'Remove',secureCheckout:'Secure checkout',checkoutBody:'Your order, shipping, taxes and payment are completed securely by Shopify.',connecting:'Connecting to Shopify…',continueCheckout:'Continue to secure checkout',checkoutUnavailable:'Checkout is unavailable.',connectionFailed:'Connection failed. Please try again.',unexpectedResponse:'Unexpected response.',enquiryNotice:'This is an enquiry, not a payment. No charge is made.',fullName:'Full name',email:'Email',deliveryCountry:'Delivery country',businessDetails:'Business details and requested quantity',orderNotes:'Order notes',submitting:'Submitting…',requestConfirmation:'Request order confirmation',shopEyebrow:'THE ART OF RED GOLD',shopIntro:'Explore the REZARAFAEL collection. Availability and prices are supplied securely by Shopify.',productEyebrow:'PERSIAN SAFFRON',originCare:'Origin and care',careBody:'Store in a cool, dry place, away from direct sunlight.',shippingPayment:'Shipping and payment',shippingPaymentBody:'Availability, shipping, taxes and payment are confirmed securely by Shopify at checkout.',footerEyebrow:'REZARAFAEL / PURE PERSIAN SAFFRON',footerTitle:'A touch of Persian gold.',footerIntro:'Discover premium-quality Persian saffron, presented with Persian heritage and modern luxury.',footerBrand:'Exceptional quality, elegance and authenticity—shared with the world.',explore:'Explore',ourStory:'Our story',enquiries:'Enquiries',talkWhatsApp:'Talk on WhatsApp',followFacebook:'Follow on Facebook',development:'Development storefront · no payment is collected',backToTop:'Back to top',facebookLabel:'REZARAFAEL on Facebook',whatsappLabel:'Contact REZARAFAEL on WhatsApp',whatsappMessage:'Hello REZARAFAEL, I would like to learn more about your premium Persian saffron.',
};
type InterfaceCopy=typeof interfaceEnglish;
const interfaceSpanish:InterfaceCopy={
 skip:'Saltar al contenido',closeBag:'Cerrar bolsa',emptyBag:'Tu bolsa está vacía.',emptyBagBody:'Descubre la colección y elige tu ritual de azafrán.',exploreCollection:'Explorar la colección',removeOne:'Quitar una unidad de',addOne:'Añadir una unidad de',subtotal:'Subtotal',shipping:'El envío y los impuestos se calculan de forma segura en Shopify.',viewBag:'Ver la bolsa completa',added:'Añadido a la bolsa',soldOut:'Agotado',quantity:'Cantidad',remove:'Eliminar',secureCheckout:'Pago seguro',checkoutBody:'Tu pedido, el envío, los impuestos y el pago se completan de forma segura en Shopify.',connecting:'Conectando con Shopify…',continueCheckout:'Continuar al pago seguro',checkoutUnavailable:'El proceso de pago no está disponible.',connectionFailed:'Error de conexión. Inténtalo de nuevo.',unexpectedResponse:'Respuesta inesperada.',enquiryNotice:'Esta es una consulta, no un pago. No se realizará ningún cargo.',fullName:'Nombre completo',email:'Correo electrónico',deliveryCountry:'País de entrega',businessDetails:'Datos de la empresa y cantidad solicitada',orderNotes:'Notas del pedido',submitting:'Enviando…',requestConfirmation:'Solicitar confirmación del pedido',shopEyebrow:'EL ARTE DEL ORO ROJO',shopIntro:'Descubre la colección REZARAFAEL. Shopify proporciona de forma segura la disponibilidad y los precios.',productEyebrow:'AZAFRÁN PERSA',originCare:'Origen y conservación',careBody:'Conservar en un lugar fresco y seco, alejado de la luz solar directa.',shippingPayment:'Envío y pago',shippingPaymentBody:'La disponibilidad, el envío, los impuestos y el pago se confirman de forma segura en Shopify al finalizar la compra.',footerEyebrow:'REZARAFAEL / AZAFRÁN PERSA PURO',footerTitle:'Un toque de oro persa.',footerIntro:'Descubre azafrán persa de calidad prémium, presentado con herencia persa y lujo contemporáneo.',footerBrand:'Calidad excepcional, elegancia y autenticidad, compartidas con el mundo.',explore:'Descubrir',ourStory:'Nuestra historia',enquiries:'Consultas',talkWhatsApp:'Hablar por WhatsApp',followFacebook:'Seguir en Facebook',development:'Tienda en desarrollo · no se realizan cobros',backToTop:'Volver arriba',facebookLabel:'REZARAFAEL en Facebook',whatsappLabel:'Contactar con REZARAFAEL por WhatsApp',whatsappMessage:'Hola REZARAFAEL, me gustaría saber más sobre su azafrán persa prémium.',
};
const interfaceTurkish:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / SAF İRAN SAFRANI',
 footerTitle:'Bir tutam Pers altını.',
 footerIntro:'Pers kültürü ve çağdaş zarafetle sunulan kaliteli İran safranını keşfedin.',
 footerBrand:'Dünyayla paylaşılan üstün kalite, zarafet ve özgünlük.',
 explore:'Keşfet',
 ourStory:'Hikâyemiz',
 enquiries:'İletişim',
 talkWhatsApp:'WhatsApp üzerinden yazın',
 followFacebook:'Facebook’ta takip edin',
 development:'Geliştirme mağazası · ödeme alınmaz',
 backToTop:'Başa dön',
 facebookLabel:'Facebook’ta REZARAFAEL',
 whatsappLabel:'WhatsApp’tan REZARAFAEL ile iletişime geçin',
 whatsappMessage:'Merhaba REZARAFAEL, kaliteli İran safranınız hakkında daha fazla bilgi almak istiyorum.',
};
const interfaceGerman:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / REINER PERSISCHER SAFRAN',
 footerTitle:'Ein Hauch persischen Goldes.',
 footerIntro:'Entdecken Sie hochwertigen persischen Safran, präsentiert mit persischem Kulturerbe und zeitgemäßem Luxus.',
 footerBrand:'Außergewöhnliche Qualität, Eleganz und Authentizität – mit der Welt geteilt.',
 explore:'Entdecken',
 ourStory:'Unsere Geschichte',
 enquiries:'Kontakt',
 talkWhatsApp:'Über WhatsApp kontaktieren',
 followFacebook:'Auf Facebook folgen',
 development:'Entwicklungs-Shop · es werden keine Zahlungen angenommen',
 backToTop:'Nach oben',
 facebookLabel:'REZARAFAEL auf Facebook',
 whatsappLabel:'REZARAFAEL über WhatsApp kontaktieren',
 whatsappMessage:'Hallo REZARAFAEL, ich möchte mehr über Ihren hochwertigen persischen Safran erfahren.',
};
const interfaceFrench:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / SAFRAN PERSAN PUR',
 footerTitle:'Une touche d’or perse.',
 footerIntro:'Découvrez un safran persan d’exception, présenté entre héritage persan et luxe contemporain.',
 footerBrand:'Une qualité exceptionnelle, de l’élégance et de l’authenticité à partager avec le monde.',
 explore:'Découvrir',
 ourStory:'Notre histoire',
 enquiries:'Contact',
 talkWhatsApp:'Nous contacter sur WhatsApp',
 followFacebook:'Suivre sur Facebook',
 development:'Boutique en développement · aucun paiement n’est encaissé',
 backToTop:'Retour en haut',
 facebookLabel:'REZARAFAEL sur Facebook',
 whatsappLabel:'Contacter REZARAFAEL sur WhatsApp',
 whatsappMessage:'Bonjour REZARAFAEL, j’aimerais en savoir plus sur votre safran persan de grande qualité.',
};
const interfaceItalian:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / PURO ZAFFERANO PERSIANO',
 footerTitle:'Un tocco d’oro persiano.',
 footerIntro:'Scopri lo zafferano persiano di alta qualità, presentato tra tradizione persiana e lusso contemporaneo.',
 footerBrand:'Qualità eccezionale, eleganza e autenticità da condividere con il mondo.',
 explore:'Esplora',
 ourStory:'La nostra storia',
 enquiries:'Contatti',
 talkWhatsApp:'Contattaci su WhatsApp',
 followFacebook:'Seguici su Facebook',
 development:'Negozio in sviluppo · non vengono effettuati pagamenti',
 backToTop:'Torna su',
 facebookLabel:'REZARAFAEL su Facebook',
 whatsappLabel:'Contatta REZARAFAEL su WhatsApp',
 whatsappMessage:'Ciao REZARAFAEL, vorrei saperne di più sul vostro zafferano persiano di alta qualità.',
};
const interfaceRussian:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / ЧИСТЫЙ ПЕРСИДСКИЙ ШАФРАН',
 footerTitle:'Прикосновение персидского золота.',
 footerIntro:'Откройте для себя высококачественный персидский шафран, представленный с уважением к наследию Персии и современному стилю.',
 footerBrand:'Безупречное качество, элегантность и подлинность, которыми мы делимся с миром.',
 explore:'Исследуйте',
 ourStory:'Наша история',
 enquiries:'Связаться',
 talkWhatsApp:'Связаться через WhatsApp',
 followFacebook:'Подписаться на Facebook',
 development:'Демонстрационная витрина · оплата не принимается',
 backToTop:'Наверх',
 facebookLabel:'REZARAFAEL в Facebook',
 whatsappLabel:'Связаться с REZARAFAEL через WhatsApp',
 whatsappMessage:'Здравствуйте, REZARAFAEL! Хочу узнать больше о вашем высококачественном персидском шафране.',
};
const interfaceChinese:InterfaceCopy={
 ...interfaceEnglish,
 footerEyebrow:'REZARAFAEL / 纯正波斯藏红花',
 footerTitle:'一抹波斯金韵。',
 footerIntro:'探索优质波斯藏红花，在波斯文化传承与现代雅致中呈现。',
 footerBrand:'与世界分享卓越品质、优雅格调与纯正风味。',
 explore:'探索',
 ourStory:'品牌故事',
 enquiries:'联系咨询',
 talkWhatsApp:'通过 WhatsApp 联系',
 followFacebook:'关注 Facebook',
 development:'开发中的商店 · 不收取任何款项',
 backToTop:'返回顶部',
 facebookLabel:'在 Facebook 关注 REZARAFAEL',
 whatsappLabel:'通过 WhatsApp 联系 REZARAFAEL',
 whatsappMessage:'您好，REZARAFAEL。我想了解更多关于贵品牌优质波斯藏红花的信息。',
};
const interfaceTranslations:Record<Locale,InterfaceCopy>={
 en:interfaceEnglish,
 es:interfaceSpanish,
 tr:interfaceTurkish,
 de:interfaceGerman,
 fr:interfaceFrench,
 it:interfaceItalian,
 ru:interfaceRussian,
 zh:interfaceChinese,
};
export const footerMeta:Record<Locale,{brandDescriptor:string;navigationLabel:string}>={
 en:{brandDescriptor:'PERSIAN SAFFRON',navigationLabel:'Footer navigation'},
 es:{brandDescriptor:'AZAFRÁN PERSA',navigationLabel:'Navegación del pie de página'},
 tr:{brandDescriptor:'İRAN SAFRANI',navigationLabel:'Altbilgi gezinmesi'},
 de:{brandDescriptor:'PERSISCHER SAFRAN',navigationLabel:'Footer-Navigation'},
 fr:{brandDescriptor:'SAFRAN PERSAN',navigationLabel:'Navigation de pied de page'},
 it:{brandDescriptor:'ZAFFERANO PERSIANO',navigationLabel:'Navigazione del piè di pagina'},
 ru:{brandDescriptor:'ПЕРСИДСКИЙ ШАФРАН',navigationLabel:'Навигация в нижнем колонтитуле'},
 zh:{brandDescriptor:'波斯藏红花',navigationLabel:'页脚导航'},
};
export const getInterfaceCopy=(locale:Locale):InterfaceCopy=>interfaceTranslations[locale];
