import type {MetadataRoute} from 'next';
import {getSiteContent} from '@/lib/site-content';
export default async function robots():Promise<MetadataRoute.Robots>{const {seo}=await getSiteContent();const base=process.env.SITE_URL||'http://localhost:3000';return {rules:seo.allowIndexing?{userAgent:'*',allow:'/',disallow:['/admin','/api/']}:{userAgent:'*',disallow:'/'},sitemap:`${base}/sitemap.xml`,host:base}}
