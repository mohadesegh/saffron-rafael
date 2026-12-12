import type {Locale} from './catalog';

export const landingCopy:Record<Locale,{
  originEyebrow:string;
  originTitle:string;
  originBody:string;
  originLink:string;
  collectionEyebrow:string;
  collectionTitle:string;
  collectionBody:string;
  collectionPhotoAlt:string;
  collectionDisclaimer:string;
  heroFacts:{label:string;value:string}[];
}>={
  en:{
    originEyebrow:'THE SAFFRON CROCUS / 01',
    originTitle:'One flower. Three crimson threads.',
    originBody:'Every saffron story begins with a violet crocus. At its heart, three crimson stigmas reveal the beginning of a remarkable journey.',
    originLink:'Follow the journey',
    collectionEyebrow:'THE COLLECTION / SAMPLE CATALOG',
    collectionTitle:'Three expressions. One origin.',
    collectionBody:'Browse the sample assortment while the merchant-approved collection is being prepared.',
    collectionPhotoAlt:'Physical reference photo of the hinged box, purple satin and glass vial.',
    collectionDisclaimer:'Sample names, weights and prices. Development catalog only.',
    heroFacts:[
      {label:'THE FLOWER',value:'A violet crocus'},
      {label:'THE THREADS',value:'Three crimson stigmas'},
      {label:'THE JOURNEY',value:'From soil to gold'},
    ],
  },
  tr:{
    originEyebrow:'SAFRAN ÇİĞDEMİ / 01',
    originTitle:'Bir çiçek. Üç kızıl tel.',
    originBody:'Safranın hikâyesi mor bir çiğdemle başlar. Çiçeğin merkezindeki üç kızıl tepecik, dikkatle izlenecek bir yolculuğun başlangıcıdır.',
    originLink:'Yolculuğu takip et',
    collectionEyebrow:'KOLEKSİYON / ÖRNEK KATALOG',
    collectionTitle:'Üç sunum. Tek köken.',
    collectionBody:'Onaylı koleksiyon hazırlanırken örnek ürünleri inceleyin.',
    collectionPhotoAlt:'Menteşeli kutu, mor saten ve cam şişenin fiziksel referans fotoğrafı.',
    collectionDisclaimer:'Ürün adları, miktarlar ve fiyatlar örnektir. Geliştirme kataloğu.',
    heroFacts:[
      {label:'ÇİÇEK',value:'Mor bir çiğdem'},
      {label:'TEPECİKLER',value:'Üç kızıl tepecik'},
      {label:'YOLCULUK',value:'Topraktan altına'},
    ],
  },
  de:{
    originEyebrow:'DER SAFRANKROKUS / 01',
    originTitle:'Eine Blüte. Drei karmesinrote Fäden.',
    originBody:'Jede Safrangeschichte beginnt mit einem violetten Krokus. In seiner Mitte markieren drei karmesinrote Narben den Anfang einer besonderen Reise.',
    originLink:'Die Reise entdecken',
    collectionEyebrow:'KOLLEKTION / MUSTERKATALOG',
    collectionTitle:'Drei Ausführungen. Ein Ursprung.',
    collectionBody:'Entdecken Sie die Beispielauswahl, bis die freigegebene Kollektion vorliegt.',
    collectionPhotoAlt:'Referenzfoto der Klappbox mit violettem Satin und Glasröhrchen.',
    collectionDisclaimer:'Beispielnamen, Mengen und Preise. Nur Entwicklungskatalog.',
    heroFacts:[
      {label:'DIE BLÜTE',value:'Ein violetter Krokus'},
      {label:'DIE FÄDEN',value:'Drei karmesinrote Narben'},
      {label:'DIE REISE',value:'Von der Erde zum Gold'},
    ],
  },
  fr:{
    originEyebrow:'LE CROCUS SAFRAN / 01',
    originTitle:'Une fleur. Trois filaments cramoisis.',
    originBody:'Toute histoire du safran commence par un crocus violet. Au cœur de la fleur, trois stigmates cramoisis ouvrent le chemin.',
    originLink:'Suivre le voyage',
    collectionEyebrow:'LA COLLECTION / CATALOGUE D’EXEMPLE',
    collectionTitle:'Trois présentations. Une origine.',
    collectionBody:'Découvrez la sélection provisoire en attendant la collection approuvée par la maison.',
    collectionPhotoAlt:'Photo de référence de la boîte à charnière, du satin violet et du tube en verre.',
    collectionDisclaimer:'Noms, quantités et prix indicatifs. Catalogue de développement uniquement.',
    heroFacts:[
      {label:'LA FLEUR',value:'Un crocus violet'},
      {label:'LES FILAMENTS',value:'Trois stigmates cramoisis'},
      {label:'LE VOYAGE',value:'De la terre à l’or'},
    ],
  },
  it:{
    originEyebrow:'IL CROCUS DELLO ZAFFERANO / 01',
    originTitle:'Un fiore. Tre fili cremisi.',
    originBody:'Ogni storia dello zafferano comincia con un croco violetto. Al centro del fiore, tre stimmi cremisi segnano l’inizio del viaggio.',
    originLink:'Segui il viaggio',
    collectionEyebrow:'LA COLLEZIONE / CATALOGO DIMOSTRATIVO',
    collectionTitle:'Tre proposte. Un’origine.',
    collectionBody:'Scopri la selezione di esempio in attesa della collezione approvata dal marchio.',
    collectionPhotoAlt:'Foto di riferimento della scatola con cerniera, del raso viola e della fiala in vetro.',
    collectionDisclaimer:'Nomi, quantità e prezzi di esempio. Solo catalogo di sviluppo.',
    heroFacts:[
      {label:'IL FIORE',value:'Un croco violetto'},
      {label:'GLI STIMMI',value:'Tre stimmi cremisi'},
      {label:'IL VIAGGIO',value:'Dalla terra all’oro'},
    ],
  },
};