import {Inquiry} from '@/components/commerce';
import {copy,isLocale} from '@/lib/catalog';
import {notFound} from 'next/navigation';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))return {};
 return {title:copy[locale].wholesale};
}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Inquiry locale={locale} kind="wholesale"/>;}
