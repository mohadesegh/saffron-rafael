import {Cart} from '@/components/commerce';import {isLocale} from '@/lib/catalog';import {notFound} from 'next/navigation';
export const metadata={title:'cart'};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Cart locale={locale}/>;}
