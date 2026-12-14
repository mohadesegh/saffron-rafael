import {promises as fs} from 'node:fs';
import path from 'node:path';
import {z} from 'zod';
import {scenes,hero,finale,videoSources} from './scenes';

const mediaSchema=z.object({poster:z.string().startsWith('/'),video:z.string().startsWith('/').or(z.literal(''))});
const blockSchema=z.object({id:z.string().min(1),eyebrow:z.string().max(120),title:z.string().min(1).max(180),body:z.string().max(600),media:mediaSchema});
export const defaultSeo={siteName:'RezaRafael',title:'REZARAFAEL — The Essence of Pure Persian Saffron',description:'Discover authentic premium Persian saffron, elegantly presented with Persian heritage and modern luxury.',keywords:['Persian saffron','premium saffron','authentic saffron','RezaRafael'],ogImage:'/images/hero.webp',allowIndexing:false,facebookUrl:'https://www.facebook.com/share/1HrnqVsn6b/?mibextid=wwXIfr',whatsappNumber:'905822139717'};
const seoSchema=z.object({siteName:z.string().min(1).max(80),title:z.string().min(1).max(70),description:z.string().min(1).max(170),keywords:z.array(z.string().min(1).max(60)).max(20),ogImage:z.string().startsWith('/'),allowIndexing:z.boolean(),facebookUrl:z.string().url().or(z.literal('')).default(defaultSeo.facebookUrl),whatsappNumber:z.string().regex(/^\d{7,15}$/).or(z.literal('')).default('905822139717')});
export const siteContentSchema=z.object({updatedAt:z.string(),seo:seoSchema.default(defaultSeo),hero:blockSchema,scenes:z.array(blockSchema).length(10),finale:blockSchema});
export type SiteContent=z.infer<typeof siteContentSchema>;
const contentPath=path.join(process.cwd(),'content','site-content.json');
export const defaultSiteContent:SiteContent={
 updatedAt:new Date(0).toISOString(),
 seo:defaultSeo,
 hero:{id:hero[0],eyebrow:'PERSIAN SAFFRON / EST. IN NATURE',title:'Where nature becomes gold.',body:'A journey through the rarest threads of Persia.',media:{poster:`/images/${hero[1]}.webp`,video:videoSources[hero[0]]??''}},
 scenes:scenes.map(([id,poster,eyebrow,title,body])=>({id,eyebrow,title,body,media:{poster:`/images/${poster}.webp`,video:videoSources[id]??''}})),
 finale:{id:finale[0],eyebrow:'THE COLLECTION',title:'Bring gold to your table.',body:'',media:{poster:`/images/${finale[1]}.webp`,video:videoSources[finale[0]]??''}},
};
export async function getSiteContent():Promise<SiteContent>{try{return siteContentSchema.parse(JSON.parse(await fs.readFile(contentPath,'utf8')))}catch{return defaultSiteContent}}
export async function saveSiteContent(content:unknown){const parsed=siteContentSchema.parse(content);await fs.mkdir(path.dirname(contentPath),{recursive:true});await fs.writeFile(contentPath,JSON.stringify({...parsed,updatedAt:new Date().toISOString()},null,2)+'\n','utf8')}
