import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {copy,isLocale,money} from '@/lib/catalog';
import {getCatalog} from '@/lib/shopify';
import {Buy} from '@/components/commerce';

export const metadata={title:'Collection'};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const products=await getCatalog();return <div className="commerce"><p className="eyebrow">THE ART OF RED GOLD</p><h1>{copy[locale].shop}</h1><p>Explore the REZARAFAEL collection. Availability and prices are supplied securely by Shopify.</p><div className="product-grid">{products.map((product,index)=><article key={product.id}><Link href={`/${locale}/shop/${product.id}`}><Image src={product.image} alt={product.name} width={800} height={650} loading={index===0?'eager':'lazy'} fetchPriority={index===0?'high':'auto'}/><h2>{product.name}</h2></Link><p>{product.weight}{product.weight?' · ':''}{money(product.price,locale,product.currency)}</p><Buy product={product} locale={locale}/></article>)}</div></div>}
