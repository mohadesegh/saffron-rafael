import Image from 'next/image';
import {notFound} from 'next/navigation';
import {isLocale,money} from '@/lib/catalog';
import {getCatalog} from '@/lib/shopify';
import {Buy} from '@/components/commerce';

export async function generateMetadata({params}:{params:Promise<{locale:string;id:string}>}){const {locale,id}=await params;if(!isLocale(locale))return {};const product=(await getCatalog(locale)).find(item=>item.id===id);return {title:product?.name||'Product',description:product?.description||undefined}}
export default async function Page({params}:{params:Promise<{locale:string;id:string}>}){const {locale,id}=await params;if(!isLocale(locale))notFound();const product=(await getCatalog(locale)).find(item=>item.id===id);if(!product)notFound();return <div className="commerce product-detail"><Image src={product.image} alt={product.name} width={900} height={900}/><div><p className="eyebrow">PERSIAN SAFFRON</p><h1>{product.name}</h1><p>{product.weight}{product.weight?' · ':''}{money(product.price,locale,product.currency)}</p>{product.description&&<p>{product.description}</p>}<Buy product={product} locale={locale}/><details><summary>Origin and care</summary><p>Store in a cool, dry place, away from direct sunlight.</p></details><details><summary>Shipping and payment</summary><p>Availability, shipping, taxes and payment are confirmed securely by Shopify at checkout.</p></details></div></div>}
