export type Product={id:string;name:string;weight:string;price:number;currency:string;variantId:string;availableForSale:boolean;image:string;description:string};
export const products:Product[]=[
 {id:'signature',name:'The Signature',weight:'2 g',price:2600,currency:'EUR',variantId:'',availableForSale:true,image:'/images/product.webp',description:'Sample product details pending merchant approval.'},
 {id:'reserve',name:'The Reserve',weight:'5 g',price:5900,currency:'EUR',variantId:'',availableForSale:true,image:'/images/product.webp',description:'Sample product details pending merchant approval.'},
 {id:'ritual',name:'The Ritual Box',weight:'Gift edition',price:8900,currency:'EUR',variantId:'',availableForSale:true,image:'/images/product.webp',description:'Sample product details pending merchant approval.'},
];
export const money=(cents:number,locale='en',currency='EUR')=>new Intl.NumberFormat(locale,{style:'currency',currency}).format(cents/100);
export const locales=['en','tr','de','fr','it'] as const;
export type Locale=(typeof locales)[number];
export function isLocale(value:string):value is Locale{return locales.some(l=>l===value)}
export const copy:Record<Locale,{shop:string;story:string;wholesale:string;bag:string;hero:string;sub:string;add:string;checkout:string}>={en:{shop:'Collection',story:'Our origins',wholesale:'Wholesale',bag:'Bag',hero:'From soil to gold.',sub:'The golden essence of Persia.',add:'Add to bag',checkout:'Checkout'},tr:{shop:'Koleksiyon',story:'Kökenimiz',wholesale:'Toptan satış',bag:'Sepet',hero:'Topraktan altına.',sub:'İran’ın altın özü.',add:'Sepete ekle',checkout:'Ödeme'},de:{shop:'Kollektion',story:'Herkunft',wholesale:'Großhandel',bag:'Warenkorb',hero:'Von der Erde zum Gold.',sub:'Die goldene Essenz Persiens.',add:'In den Warenkorb',checkout:'Kasse'},fr:{shop:'Collection',story:'Nos origines',wholesale:'Vente en gros',bag:'Panier',hero:'De la terre à l’or.',sub:'L’essence dorée de la Perse.',add:'Ajouter au panier',checkout:'Commander'},it:{shop:'Collezione',story:'Le origini',wholesale:'Ingrosso',bag:'Carrello',hero:'Dalla terra all’oro.',sub:'L’essenza dorata della Persia.',add:'Aggiungi al carrello',checkout:'Pagamento'}};
