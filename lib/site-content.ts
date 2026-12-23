import {promises as fs} from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import {get,put} from '@vercel/blob';
import {scenes,hero,finale,videoSources} from './scenes';
import {collectionFinaleImage} from './product-media';
import {products as defaultProducts,type Product} from './catalog';

const mediaSchema=z.object({poster:z.string().startsWith('/'),video:z.string().startsWith('/').or(z.literal(''))});
const blockSchema=z.object({id:z.string().min(1),eyebrow:z.string().max(120),title:z.string().min(1).max(180),body:z.string().max(600),media:mediaSchema});
const productSchema=z.object({id:z.string().regex(/^[a-z0-9-]+$/),name:z.string().min(1).max(100),weight:z.string().min(1).max(40),price:z.number().int().nonnegative(),currency:z.string().length(3),variantId:z.string(),availableForSale:z.boolean(),image:z.string().min(1),description:z.string().max(600)});
export type SiteProduct=z.infer<typeof productSchema>;
const typedDefaultProducts:Product[]=defaultProducts;
export const defaultSeo={siteName:'RezaRafael',title:'REZARAFAEL — The Essence of Pure Persian Saffron',description:'Discover authentic premium Persian saffron, elegantly presented with Persian heritage and modern luxury.',keywords:['Persian saffron','premium saffron','authentic saffron','RezaRafael'],ogImage:'/images/hero.webp',allowIndexing:false,facebookUrl:'https://www.facebook.com/share/1HrnqVsn6b/?mibextid=wwXIfr',whatsappNumber:'905822139717'};
const seoSchema=z.object({siteName:z.string().min(1).max(80),title:z.string().min(1).max(70),description:z.string().min(1).max(170),keywords:z.array(z.string().min(1).max(60)).max(20),ogImage:z.string().startsWith('/'),allowIndexing:z.boolean(),facebookUrl:z.string().url().or(z.literal('')).default(defaultSeo.facebookUrl),whatsappNumber:z.string().regex(/^\d{7,15}$/).or(z.literal('')).default('905822139717')});
export const siteContentSchema=z.object({updatedAt:z.string(),seo:seoSchema.default(defaultSeo),products:z.array(productSchema).min(1).max(30).default(typedDefaultProducts),hero:blockSchema,scenes:z.array(blockSchema).length(10),finale:blockSchema});
export type SiteContent=z.infer<typeof siteContentSchema>;
const contentPath=path.join(process.cwd(),'content','site-content.json');
const blobPath='content/site-content.json';
export const defaultSiteContent:SiteContent={
 updatedAt:new Date(0).toISOString(),
 seo:defaultSeo,
 products:typedDefaultProducts,
 hero:{id:hero[0],eyebrow:'PERSIAN SAFFRON / EST. IN NATURE',title:'Where nature becomes gold.',body:'A journey through the rarest threads of Persia.',media:{poster:`/images/${hero[1]}.webp`,video:''}},
 scenes:scenes.map(([id,poster,eyebrow,title,body])=>({id,eyebrow,title,body,media:{poster:`/images/${poster==='saffron-vial-editorial'?'saffron-vial-editorial.png':`${poster}.webp`}`,video:videoSources[id]??''}})),
 finale:{id:finale[0],eyebrow:'THE COLLECTION',title:'Bring gold to your table.',body:'',media:{poster:collectionFinaleImage,video:videoSources[finale[0]]??''}},
};
export async function getSiteContent():Promise<SiteContent>{
 if(process.env.BLOB_READ_WRITE_TOKEN||process.env.BLOB_STORE_ID){try{const blob=await get(blobPath,{access:'private',useCache:false});if(blob?.statusCode===200)return siteContentSchema.parse(await new Response(blob.stream).json())}catch{/* Use the bundled defaults until the first admin save. */}}
 try{return siteContentSchema.parse(JSON.parse(await fs.readFile(contentPath,'utf8')))}catch{return defaultSiteContent}
}
export async function saveSiteContent(content:unknown){
 const validated=siteContentSchema.parse(content);
 const parsed={...validated,updatedAt:new Date().toISOString()};
 const serialized=JSON.stringify(parsed,null,2)+'\n';
 if(process.env.BLOB_READ_WRITE_TOKEN||process.env.BLOB_STORE_ID){await put(blobPath,serialized,{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'});return}
 await fs.mkdir(path.dirname(contentPath),{recursive:true});
 await fs.writeFile(contentPath,serialized,'utf8');
}
