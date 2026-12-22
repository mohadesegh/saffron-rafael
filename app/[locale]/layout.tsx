import '../globals.css';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {isLocale,locales,copy,getInterfaceCopy} from '@/lib/catalog';
import {CartDrawer,CartProvider} from '@/components/cart';
import {Header,MotionRoot} from '@/components/shell';
import {getSiteContent} from '@/lib/site-content';
import {SiteFooter} from '@/components/site-footer';
import {WhatsAppContact} from '@/components/whatsapp-contact';
import {getCatalog} from '@/lib/shopify';
export function generateStaticParams(){return locales.map(locale=>({locale}));}
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;if(!isLocale(locale))return {};const {seo}=await getSiteContent();const title=locale==='es'?'REZARAFAEL — La esencia del auténtico azafrán persa':seo.title;const description=locale==='en'?seo.description:copy[locale].sub;return {title:{default:title,template:`%s | ${seo.siteName}`},description,keywords:seo.keywords,metadataBase:new URL(process.env.SITE_URL||'http://localhost:3000'),robots:{index:seo.allowIndexing,follow:seo.allowIndexing},alternates:{canonical:`/${locale}`,languages:Object.fromEntries(locales.map(l=>[l,`/${l}`]))},openGraph:{type:'website',siteName:seo.siteName,title,description,locale:locale==='es'?'es_ES':locale,images:[{url:seo.ogImage}]},twitter:{card:'summary_large_image',title,description,images:[seo.ogImage]}}}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();const [{seo},products]=await Promise.all([getSiteContent(),getCatalog(locale)]);return <html lang={locale}><body><CartProvider products={products}><MotionRoot/><a className="skip" href="#main">{getInterfaceCopy(locale).skip}</a><Header locale={locale}/><CartDrawer locale={locale}/><main id="main">{children}</main><WhatsAppContact locale={locale} number={seo.whatsappNumber}/><SiteFooter locale={locale} seo={seo}/></CartProvider></body></html>}
