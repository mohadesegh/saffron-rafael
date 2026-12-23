import type {Locale} from './catalog';

export type CommerceCopy={
  shopEyebrow:string;
  shopIntro:string;
  productEyebrow:string;
  productName:string;
  soldOut:string;
  subtotal:string;
  wholesaleEyebrow:string;
  enquiryNotice:string;
  fullName:string;
  email:string;
  deliveryCountry:string;
  businessDetails:string;
  orderNotes:string;
  submitting:string;
  requestConfirmation:string;
  connectionFailed:string;
  unexpectedResponse:string;
  inquiryTooLarge:string;
  inquiryInvalid:string;
  inquiryDemo:string;
  inquiryMerchantUnavailable:string;
  inquirySendFailed:string;
  inquirySent:string;
  inquiryFailed:string;
};

export const commerceCopy:Record<Locale,CommerceCopy>={
  en:{
    shopEyebrow:'THE ART OF RED GOLD',
    shopIntro:'Explore the REZARAFAEL collection. Availability and prices are supplied securely by Shopify.',
    productEyebrow:'PERSIAN SAFFRON',
    productName:'Persian Saffron',
    soldOut:'Sold out',
    subtotal:'Subtotal',
    wholesaleEyebrow:'REZARAFAEL / WHOLESALE',
    enquiryNotice:'This is an enquiry, not a payment. No charge is made.',
    fullName:'Full name',
    email:'Email',
    deliveryCountry:'Delivery country',
    businessDetails:'Business details and requested quantity',
    orderNotes:'Order notes',
    submitting:'Submitting…',
    requestConfirmation:'Request order confirmation',
    connectionFailed:'Connection failed. Please try again.',
    unexpectedResponse:'Unexpected response.',
    inquiryTooLarge:'Request too large.',
    inquiryInvalid:'Please verify your details.',
    inquiryDemo:'Demo only: validated locally; no order has been sent.',
    inquiryMerchantUnavailable:'Merchant service is not configured.',
    inquirySendFailed:'Unable to send enquiry.',
    inquirySent:'Enquiry sent. Await merchant confirmation.',
    inquiryFailed:'Unable to process request.',
  },
  es:{
    shopEyebrow:'EL ARTE DEL ORO ROJO',
    shopIntro:'Descubre la colección REZARAFAEL. Shopify proporciona de forma segura la disponibilidad y los precios.',
    productEyebrow:'AZAFRÁN PERSA',
    productName:'Azafrán persa',
    soldOut:'Agotado',
    subtotal:'Subtotal',
    wholesaleEyebrow:'REZARAFAEL / VENTA AL POR MAYOR',
    enquiryNotice:'Esta es una consulta, no un pago. No se realizará ningún cargo.',
    fullName:'Nombre completo',
    email:'Correo electrónico',
    deliveryCountry:'País de entrega',
    businessDetails:'Datos de la empresa y cantidad solicitada',
    orderNotes:'Notas del pedido',
    submitting:'Enviando…',
    requestConfirmation:'Solicitar confirmación del pedido',
    connectionFailed:'Error de conexión. Inténtalo de nuevo.',
    unexpectedResponse:'Respuesta inesperada.',
    inquiryTooLarge:'La solicitud es demasiado grande.',
    inquiryInvalid:'Revisa tus datos, por favor.',
    inquiryDemo:'Modo de prueba: datos validados localmente; no se ha enviado ningún pedido.',
    inquiryMerchantUnavailable:'El servicio del comerciante no está configurado.',
    inquirySendFailed:'No se pudo enviar la consulta.',
    inquirySent:'Consulta enviada. Esperando la confirmación del comerciante.',
    inquiryFailed:'No se pudo procesar la solicitud.',
  },
  tr:{
    shopEyebrow:'KIRMIZI ALTININ SANATI',
    shopIntro:'REZARAFAEL koleksiyonunu keşfedin. Stok durumu ve fiyatlar Shopify tarafından güvenle sağlanır.',
    productEyebrow:'İRAN SAFRANI',
    productName:'İran safranı',
    soldOut:'Tükendi',
    subtotal:'Ara toplam',
    wholesaleEyebrow:'REZARAFAEL / TOPTAN SATIŞ',
    enquiryNotice:'Bu bir bilgi talebidir, ödeme değildir. Ücret alınmaz.',
    fullName:'Ad soyad',
    email:'E-posta',
    deliveryCountry:'Teslimat ülkesi',
    businessDetails:'İşletme bilgileri ve talep edilen miktar',
    orderNotes:'Sipariş notları',
    submitting:'Gönderiliyor…',
    requestConfirmation:'Sipariş onayı isteyin',
    connectionFailed:'Bağlantı kurulamadı. Lütfen yeniden deneyin.',
    unexpectedResponse:'Beklenmeyen yanıt.',
    inquiryTooLarge:'Talep çok büyük.',
    inquiryInvalid:'Lütfen bilgilerinizi kontrol edin.',
    inquiryDemo:'Demo modu: bilgiler yerel olarak doğrulandı, talep gönderilmedi.',
    inquiryMerchantUnavailable:'Satıcı hizmeti yapılandırılmamış.',
    inquirySendFailed:'Talep gönderilemedi.',
    inquirySent:'Talep gönderildi. Satıcı onayı bekleniyor.',
    inquiryFailed:'Talep işlenemedi.',
  },
  de:{
    shopEyebrow:'DIE KUNST DES ROTEN GOLDS',
    shopIntro:'Entdecken Sie die REZARAFAEL-Kollektion. Verfügbarkeit und Preise werden sicher von Shopify bereitgestellt.',
    productEyebrow:'PERSISCHER SAFRAN',
    productName:'Persischer Safran',
    soldOut:'Ausverkauft',
    subtotal:'Zwischensumme',
    wholesaleEyebrow:'REZARAFAEL / GROSSHANDEL',
    enquiryNotice:'Dies ist eine Anfrage, keine Zahlung. Es wird nichts berechnet.',
    fullName:'Vollständiger Name',
    email:'E-Mail',
    deliveryCountry:'Lieferland',
    businessDetails:'Unternehmensangaben und gewünschte Menge',
    orderNotes:'Bestellhinweise',
    submitting:'Wird gesendet…',
    requestConfirmation:'Bestellbestätigung anfragen',
    connectionFailed:'Verbindung fehlgeschlagen. Bitte versuchen Sie es erneut.',
    unexpectedResponse:'Unerwartete Antwort.',
    inquiryTooLarge:'Die Anfrage ist zu groß.',
    inquiryInvalid:'Bitte überprüfen Sie Ihre Angaben.',
    inquiryDemo:'Demomodus: lokal geprüft; es wurde keine Anfrage gesendet.',
    inquiryMerchantUnavailable:'Der Händlerdienst ist nicht konfiguriert.',
    inquirySendFailed:'Die Anfrage konnte nicht gesendet werden.',
    inquirySent:'Anfrage gesendet. Bitte warten Sie auf die Bestätigung des Händlers.',
    inquiryFailed:'Die Anfrage konnte nicht verarbeitet werden.',
  },
  fr:{
    shopEyebrow:'L’ART DE L’OR ROUGE',
    shopIntro:'Découvrez la collection REZARAFAEL. Shopify fournit de manière sécurisée la disponibilité et les prix.',
    productEyebrow:'SAFRAN PERSAN',
    productName:'Safran persan',
    soldOut:'Épuisé',
    subtotal:'Sous-total',
    wholesaleEyebrow:'REZARAFAEL / VENTE EN GROS',
    enquiryNotice:'Ceci est une demande de renseignements, pas un paiement. Aucun montant ne sera prélevé.',
    fullName:'Nom complet',
    email:'Adresse e-mail',
    deliveryCountry:'Pays de livraison',
    businessDetails:'Informations sur l’entreprise et quantité souhaitée',
    orderNotes:'Notes de commande',
    submitting:'Envoi en cours…',
    requestConfirmation:'Demander la confirmation de commande',
    connectionFailed:'Échec de la connexion. Veuillez réessayer.',
    unexpectedResponse:'Réponse inattendue.',
    inquiryTooLarge:'La demande est trop volumineuse.',
    inquiryInvalid:'Veuillez vérifier vos informations.',
    inquiryDemo:'Mode démo : demande validée localement, aucun envoi effectué.',
    inquiryMerchantUnavailable:'Le service marchand n’est pas configuré.',
    inquirySendFailed:'Impossible d’envoyer la demande.',
    inquirySent:'Demande envoyée. En attente de la confirmation du marchand.',
    inquiryFailed:'Impossible de traiter la demande.',
  },
  it:{
    shopEyebrow:'L’ARTE DELL’ORO ROSSO',
    shopIntro:'Scopri la collezione REZARAFAEL. Shopify fornisce disponibilità e prezzi in modo sicuro.',
    productEyebrow:'ZAFFERANO PERSIANO',
    productName:'Zafferano persiano',
    soldOut:'Esaurito',
    subtotal:'Subtotale',
    wholesaleEyebrow:'REZARAFAEL / INGROSSO',
    enquiryNotice:'Questa è una richiesta di informazioni, non un pagamento. Non verrà effettuato alcun addebito.',
    fullName:'Nome e cognome',
    email:'E-mail',
    deliveryCountry:'Paese di consegna',
    businessDetails:'Dati aziendali e quantità richiesta',
    orderNotes:'Note sull’ordine',
    submitting:'Invio in corso…',
    requestConfirmation:'Richiedi conferma dell’ordine',
    connectionFailed:'Connessione non riuscita. Riprova.',
    unexpectedResponse:'Risposta imprevista.',
    inquiryTooLarge:'La richiesta è troppo grande.',
    inquiryInvalid:'Verifica i tuoi dati.',
    inquiryDemo:'Modalità demo: dati convalidati localmente; nessuna richiesta è stata inviata.',
    inquiryMerchantUnavailable:'Il servizio del venditore non è configurato.',
    inquirySendFailed:'Impossibile inviare la richiesta.',
    inquirySent:'Richiesta inviata. In attesa della conferma del venditore.',
    inquiryFailed:'Impossibile elaborare la richiesta.',
  },
  ru:{
    shopEyebrow:'ИСКУССТВО КРАСНОГО ЗОЛОТА',
    shopIntro:'Откройте для себя коллекцию REZARAFAEL. Наличие и цены безопасно предоставляются Shopify.',
    productEyebrow:'ПЕРСИДСКИЙ ШАФРАН',
    productName:'Персидский шафран',
    soldOut:'Нет в наличии',
    subtotal:'Промежуточный итог',
    wholesaleEyebrow:'REZARAFAEL / ОПТОВЫМ КЛИЕНТАМ',
    enquiryNotice:'Это запрос, а не оплата. Списание средств не производится.',
    fullName:'Полное имя',
    email:'Электронная почта',
    deliveryCountry:'Страна доставки',
    businessDetails:'Данные компании и необходимое количество',
    orderNotes:'Примечания к заказу',
    submitting:'Отправка…',
    requestConfirmation:'Запросить подтверждение заказа',
    connectionFailed:'Не удалось подключиться. Попробуйте ещё раз.',
    unexpectedResponse:'Непредвиденный ответ.',
    inquiryTooLarge:'Запрос слишком большой.',
    inquiryInvalid:'Проверьте введённые данные.',
    inquiryDemo:'Демо-режим: данные проверены локально, запрос не отправлен.',
    inquiryMerchantUnavailable:'Сервис продавца не настроен.',
    inquirySendFailed:'Не удалось отправить запрос.',
    inquirySent:'Запрос отправлен. Ожидайте подтверждения продавца.',
    inquiryFailed:'Не удалось обработать запрос.',
  },
  zh:{
    shopEyebrow:'红金艺术',
    shopIntro:'探索 REZARAFAEL 系列。商品库存与价格由 Shopify 安全提供。',
    productEyebrow:'波斯藏红花',
    productName:'波斯藏红花',
    soldOut:'暂时缺货',
    subtotal:'小计',
    wholesaleEyebrow:'REZARAFAEL / 批发合作',
    enquiryNotice:'这是咨询请求，不是付款，不会收取费用。',
    fullName:'姓名',
    email:'电子邮箱',
    deliveryCountry:'配送国家或地区',
    businessDetails:'企业信息及所需数量',
    orderNotes:'订单备注',
    submitting:'正在提交…',
    requestConfirmation:'请求确认订单',
    connectionFailed:'连接失败，请重试。',
    unexpectedResponse:'收到意外响应。',
    inquiryTooLarge:'请求内容过大。',
    inquiryInvalid:'请检查填写的信息。',
    inquiryDemo:'演示模式：信息已在本地验证，未发送订单。',
    inquiryMerchantUnavailable:'商家服务尚未配置。',
    inquirySendFailed:'无法发送咨询请求。',
    inquirySent:'咨询已发送，请等待商家确认。',
    inquiryFailed:'无法处理该请求。',
  },
};

const inquiryResponseKeys:Record<string,keyof CommerceCopy>={
  'Request too large.':'inquiryTooLarge',
  'Please verify your details.':'inquiryInvalid',
  'Demo only: validated locally; no order has been sent.':'inquiryDemo',
  'Merchant service is not configured.':'inquiryMerchantUnavailable',
  'Unable to send enquiry.':'inquirySendFailed',
  'Enquiry sent. Await merchant confirmation.':'inquirySent',
  'Unable to process request.':'inquiryFailed',
};

export function localizeInquiryResponse(message:string,locale:Locale){
  const key=inquiryResponseKeys[message];
  return key?commerceCopy[locale][key]:message;
}

export function localizeProductName(name:string,locale:Locale){
  return name==='Persian Saffron'?commerceCopy[locale].productName:name;
}
