export type Product={id:string;name:string;weight:string;price:number;currency:string;variantId:string;availableForSale:boolean;image:string;description:string};
export const products:Product[]=[
 {id:'signature',name:'The Signature',weight:'2 g',price:2600,currency:'EUR',variantId:'',availableForSale:true,image:'/images/saffron-vial-editorial.png',description:'Sample product details pending merchant approval.'},
 {id:'reserve',name:'The Reserve',weight:'5 g',price:5900,currency:'EUR',variantId:'',availableForSale:true,image:'/images/saffron-vial-editorial.png',description:'Sample product details pending merchant approval.'},
 {id:'ritual',name:'The Ritual',weight:'Gift edition',price:8900,currency:'EUR',variantId:'',availableForSale:true,image:'/images/saffron-vial-editorial.png',description:'Sample product details pending merchant approval.'},
];
export const money=(cents:number,locale='en',currency='EUR')=>new Intl.NumberFormat(locale,{style:'currency',currency}).format(cents/100);
export const locales=['en','tr','de','fr','it','ru','zh'] as const;
export type Locale=(typeof locales)[number];
export function isLocale(value:string):value is Locale{return locales.some(l=>l===value)}
export const localeNames:Record<Locale,string>={en:'English',tr:'Türkçe',de:'Deutsch',fr:'Français',it:'Italiano',ru:'Русский',zh:'中文'};
type StoreCopy={shop:string;story:string;wholesale:string;bag:string;hero:string;sub:string;add:string;checkout:string;changeLanguage:string;mainNavigation:string;openNavigation:string;closeNavigation:string;items:string};
export const copy:Record<Locale,StoreCopy>={
 en:{shop:'Collection',story:'Our origins',wholesale:'Wholesale',bag:'Bag',hero:'From soil to gold.',sub:'The golden essence of Persia.',add:'Add to bag',checkout:'Checkout',changeLanguage:'Change language',mainNavigation:'Main navigation',openNavigation:'Open navigation',closeNavigation:'Close navigation',items:'items'},
 tr:{shop:'Koleksiyon',story:'Kökenimiz',wholesale:'Toptan satış',bag:'Sepet',hero:'Topraktan altına.',sub:'İran’ın altın özü.',add:'Sepete ekle',checkout:'Ödeme',changeLanguage:'Dili değiştir',mainNavigation:'Ana menü',openNavigation:'Menüyü aç',closeNavigation:'Menüyü kapat',items:'ürün'},
 de:{shop:'Kollektion',story:'Unsere Herkunft',wholesale:'Großhandel',bag:'Warenkorb',hero:'Von der Erde zum Gold.',sub:'Die goldene Essenz Persiens.',add:'In den Warenkorb',checkout:'Zur Kasse',changeLanguage:'Sprache ändern',mainNavigation:'Hauptnavigation',openNavigation:'Navigation öffnen',closeNavigation:'Navigation schließen',items:'Artikel'},
 fr:{shop:'Collection',story:'Nos origines',wholesale:'Vente en gros',bag:'Panier',hero:'De la terre à l’or.',sub:'L’essence dorée de la Perse.',add:'Ajouter au panier',checkout:'Commander',changeLanguage:'Changer de langue',mainNavigation:'Navigation principale',openNavigation:'Ouvrir la navigation',closeNavigation:'Fermer la navigation',items:'articles'},
 it:{shop:'Collezione',story:'Le origini',wholesale:'Ingrosso',bag:'Carrello',hero:'Dalla terra all’oro.',sub:'L’essenza dorata della Persia.',add:'Aggiungi al carrello',checkout:'Pagamento',changeLanguage:'Cambia lingua',mainNavigation:'Navigazione principale',openNavigation:'Apri navigazione',closeNavigation:'Chiudi navigazione',items:'articoli'},
 ru:{shop:'Коллекция',story:'Наше происхождение',wholesale:'Оптовым клиентам',bag:'Корзина',hero:'От земли к золоту.',sub:'Золотая сущность Персии.',add:'Добавить в корзину',checkout:'Оформить заказ',changeLanguage:'Изменить язык',mainNavigation:'Основная навигация',openNavigation:'Открыть меню',closeNavigation:'Закрыть меню',items:'товаров'},
 zh:{shop:'典藏系列',story:'我们的起源',wholesale:'批发合作',bag:'购物袋',hero:'从大地到金色臻品。',sub:'源自波斯的金色精粹。',add:'加入购物袋',checkout:'结账',changeLanguage:'切换语言',mainNavigation:'主导航',openNavigation:'打开导航',closeNavigation:'关闭导航',items:'件商品'},
};
