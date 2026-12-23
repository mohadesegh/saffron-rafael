import Link from 'next/link';
import {notFound} from 'next/navigation';
import {copy,isLocale,money} from '@/lib/catalog';
import {commerceCopy} from '@/lib/commerce-copy';
import {getCatalog} from '@/lib/shopify';
import {Buy} from '@/components/commerce';
import {CollectionGallery} from '@/components/collection-gallery';
import {collectionProductImageSets} from '@/lib/product-media';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))return {};
 return {title:copy[locale].shop};
}

export default async function Page({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const products=await getCatalog(locale);
 const t=commerceCopy[locale];
 return <div className="commerce">
  <p className="eyebrow">{t.shopEyebrow}</p>
  <h1>{copy[locale].shop}</h1>
  <p>{t.shopIntro}</p>
  <div className="commerce-product-list">{products.map((product,index)=>{
   const images=[product.image,...collectionProductImageSets[index%collectionProductImageSets.length].filter(image=>image!==product.image)].slice(0,4);
   const label=`${product.name} ${product.weight}`;
   return <article className="commerce-product-card" key={product.id}>
    <CollectionGallery locale={locale} images={images} label={label} priority={index===0} sizes="(max-width: 760px) 88vw, (max-width: 900px) 42vw, 28vw"/>
    <div className="commerce-product-copy">
     <p className="eyebrow">{t.productEyebrow}</p>
     <Link href={`/${locale}/shop/${product.id}`}><h2>{product.name}</h2></Link>
     <p>{product.weight}</p>
     <strong className="commerce-product-price">{money(product.price,locale,product.currency)}</strong>
     <Buy product={product} locale={locale}/>
    </div>
   </article>;
  })}</div>
 </div>;
}
