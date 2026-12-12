import {Inquiry} from '@/components/commerce';import {isLocale} from '@/lib/catalog';import {notFound} from 'next/navigation';
export const metadata={title:'wholesale'};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Inquiry locale={locale} kind="wholesale"/>;}
