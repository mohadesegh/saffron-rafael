import {Journey} from '@/components/journey';
import {isLocale} from '@/lib/catalog';
import {notFound} from 'next/navigation';
import {getSiteContent} from '@/lib/site-content';
export const revalidate=3600;
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Journey locale={locale} content={await getSiteContent()}/>}
